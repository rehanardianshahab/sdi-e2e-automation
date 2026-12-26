import { Browser, BrowserContext, Cookie, Page } from 'playwright';
import { ACCOUNTS, BASE_URL, PLAYWRIGHT_RUNTIME } from '../config/env.js';
import { performLogin } from '../pages/auth.page.js';
import { StepLogger, ModuleCode } from './step-logger.js';
import { attachVisualCursor } from './visual-cursor.js';

export type SessionRoleKey = 'pemohon' | 'penyedia' | 'sekretariat';

interface SavedRoleState {
  cookies: Cookie[];
  localStorage: Record<string, string>;
  sessionStorage: Record<string, string>;
}

/**
 * Single-Window BrowserSessionPool:
 * Hanya membuka SATU BrowserContext & SATU Page (1 jendela browser saja) agar tidak
 * saling menimpa di layar, sambil menyimpan & memulihkan cookies/storage per Role
 * sehingga perpindahan antar akun tetap instan tanpa login berulang.
 */
export class BrowserSessionPool {
  private browser: Browser;
  private context: BrowserContext | null = null;
  private page: Page | null = null;
  private activeRole: SessionRoleKey | null = null;
  private savedStates = new Map<SessionRoleKey, SavedRoleState>();

  constructor(browser: Browser) {
    this.browser = browser;
  }

  private async captureCurrentState(): Promise<SavedRoleState> {
    if (!this.context || !this.page || this.page.isClosed()) {
      return { cookies: [], localStorage: {}, sessionStorage: {} };
    }
    const cookies = await this.context.cookies().catch(() => []);
    const storage = await this.page
      .evaluate(() => {
        const ls: Record<string, string> = {};
        const ss: Record<string, string> = {};
        try {
          for (let i = 0; i < window.localStorage.length; i++) {
            const k = window.localStorage.key(i);
            if (k !== null) ls[k] = window.localStorage.getItem(k) ?? '';
          }
        } catch {
          // ignore cross-origin
        }
        try {
          for (let i = 0; i < window.sessionStorage.length; i++) {
            const k = window.sessionStorage.key(i);
            if (k !== null) ss[k] = window.sessionStorage.getItem(k) ?? '';
          }
        } catch {
          // ignore cross-origin
        }
        return { ls, ss };
      })
      .catch(() => ({ ls: {} as Record<string, string>, ss: {} as Record<string, string> }));

    return {
      cookies,
      localStorage: storage.ls,
      sessionStorage: storage.ss
    };
  }

  private async clearActiveSession(): Promise<void> {
    if (!this.context || !this.page || this.page.isClosed()) return;
    await this.context.clearCookies().catch(() => {});
    await this.page
      .evaluate(() => {
        try {
          window.localStorage.clear();
        } catch {
          // ignore
        }
        try {
          window.sessionStorage.clear();
        } catch {
          // ignore
        }
      })
      .catch(() => {});
    // Reset URL ke about:blank agar performLogin tidak mengira sesi lama masih aktif dari URL sebelumnya
    await this.page.goto('about:blank', { waitUntil: 'domcontentloaded' }).catch(() => {});
  }

  private async restoreRoleState(state: SavedRoleState): Promise<void> {
    if (!this.context || !this.page || this.page.isClosed()) return;
    if (state.cookies.length > 0) {
      await this.context.addCookies(state.cookies).catch(() => {});
    }
    if (!this.page.url().startsWith(BASE_URL)) {
      await this.page.goto(`${BASE_URL}/login`, { waitUntil: 'domcontentloaded' }).catch(() => {});
    }
    await this.page
      .evaluate(
        ({ ls, ss }) => {
          try {
            window.localStorage.clear();
            for (const [k, v] of Object.entries(ls)) {
              window.localStorage.setItem(k, v);
            }
          } catch {
            // ignore
          }
          try {
            window.sessionStorage.clear();
            for (const [k, v] of Object.entries(ss)) {
              window.sessionStorage.setItem(k, v);
            }
          } catch {
            // ignore
          }
        },
        { ls: state.localStorage, ss: state.sessionStorage }
      )
      .catch(() => {});
  }

  async getPage(
    roleKey: SessionRoleKey,
    logger: StepLogger,
    moduleCode: ModuleCode = 'AUTH'
  ): Promise<Page> {
    const account = ACCOUNTS[roleKey];

    // Buat 1 BrowserContext & 1 Page tunggal jika belum ada
    if (!this.context || !this.page || this.page.isClosed()) {
      this.context = await this.browser.newContext({
        viewport: PLAYWRIGHT_RUNTIME.viewport
      });
      this.page = await this.context.newPage();
      await attachVisualCursor(this.page);
      this.activeRole = null;
    }

    // Jika role yang diminta sudah aktif di jendela tunggal ini, langsung pakai
    if (this.activeRole === roleKey) {
      return this.page;
    }

    // Simpan sesi role sebelumnya sebelum berpindah akun di jendela yang sama
    if (this.activeRole) {
      const prevState = await this.captureCurrentState();
      this.savedStates.set(this.activeRole, prevState);
      await this.clearActiveSession();
    }

    const cached = this.savedStates.get(roleKey);
    if (cached && cached.cookies.length > 0) {
      await this.restoreRoleState(cached);
      this.activeRole = roleKey;
      console.log(`   🔄 [Single Browser] Beralih sesi ke ${account.roleLabel} (${account.username})`);
      return this.page;
    }

    // Role ini belum pernah login pada run ini -> login di jendela tunggal yang sama
    await performLogin(
      this.page,
      logger,
      {
        username: account.username,
        password: account.password,
        roleName: account.roleLabel
      },
      moduleCode
    );
    this.activeRole = roleKey;
    const freshState = await this.captureCurrentState();
    this.savedStates.set(roleKey, freshState);

    return this.page;
  }

  async closeAll(): Promise<void> {
    if (this.context) {
      await this.context.close().catch(() => {});
      this.context = null;
      this.page = null;
    }
    this.activeRole = null;
    this.savedStates.clear();
  }
}
