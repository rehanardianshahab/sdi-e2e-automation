import { Browser, BrowserContext, Page } from 'playwright';
import { ACCOUNTS, PLAYWRIGHT_RUNTIME, RoleAccount } from '../config/env.js';
import { performLogin } from '../pages/auth.page.js';
import { StepLogger, ModuleCode } from './step-logger.js';
import { attachVisualCursor } from './visual-cursor.js';

export type SessionRoleKey = 'pemohon' | 'penyedia' | 'sekretariat';

interface PooledSession {
  context: BrowserContext;
  page: Page;
  account: RoleAccount;
  loggedIn: boolean;
}

/**
 * Mengelola BrowserContext & Page reusable per Role agar tidak perlu membuat
 * context baru dan login berulang kali pada flow multi-role.
 */
export class BrowserSessionPool {
  private browser: Browser;
  private sessions = new Map<SessionRoleKey, PooledSession>();

  constructor(browser: Browser) {
    this.browser = browser;
  }

  async getPage(
    roleKey: SessionRoleKey,
    logger: StepLogger,
    moduleCode: ModuleCode = 'AUTH'
  ): Promise<Page> {
    let session = this.sessions.get(roleKey);
    const account = ACCOUNTS[roleKey];

    if (!session || session.page.isClosed()) {
      const context = await this.browser.newContext({
        viewport: PLAYWRIGHT_RUNTIME.viewport
      });
      const page = await context.newPage();
      await attachVisualCursor(page);
      session = { context, page, account, loggedIn: false };
      this.sessions.set(roleKey, session);
    }

    if (!session.loggedIn) {
      await performLogin(
        session.page,
        logger,
        {
          username: account.username,
          password: account.password,
          roleName: account.roleLabel
        },
        moduleCode
      );
      session.loggedIn = true;
    }

    return session.page;
  }

  async closeAll(): Promise<void> {
    for (const session of this.sessions.values()) {
      await session.context.close().catch(() => {});
    }
    this.sessions.clear();
  }
}

