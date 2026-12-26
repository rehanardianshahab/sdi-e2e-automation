import { Page } from 'playwright';
import { StepLogger, ModuleCode } from '../utils/step-logger.js';
import { safeNavigate, safeDismissUnexpectedPopups } from '../utils/page-error-guard.js';
import { fillLocatorWithLog, clickLocatorWithLog } from '../utils/id-helper.js';
import { BASE_URL } from '../config/env.js';

export interface LoginCredentials {
  username: string;
  password: string;
  roleName?: string;
}

export interface LoginCheckStatus {
  isLoggedIn: boolean;
  usernameOrRole?: string;
  reason: string;
}

/**
 * Memeriksa secara akurat apakah browser saat ini sudah berada dalam status login (sesi aktif)
 */
export async function checkIsLoggedIn(page: Page): Promise<LoginCheckStatus> {
  try {
    const currentUrl = page.url();

    // 0. Jika masih di about:blank atau belum membuka halaman web, belum login
    if (!currentUrl || currentUrl === 'about:blank' || !currentUrl.startsWith('http')) {
      return { isLoggedIn: false, reason: 'Browser belum memuat halaman web (about:blank)' };
    }

    // 1. Jika masih di halaman login dengan form input terbuka, pasti belum login
    const isLoginPage = currentUrl.includes('/login') || currentUrl.includes('/auth/signin');
    const hasLoginInput = await page
      .locator('#email, input[name="username"], input[name="password"]')
      .first()
      .isVisible({ timeout: 400 })
      .catch(() => false);

    if (isLoginPage && hasLoginInput) {
      return { isLoggedIn: false, reason: 'Masih di halaman login dengan form input aktif' };
    }

    // 2. Cek apakah ada tombol "Masuk" atau "Login" di navbar (indikator kuat belum login)
    const hasLoginNavBtn = await page
      .locator('header a:has-text("Masuk"), header a:has-text("Login"), header button:has-text("Masuk"), header button:has-text("Login")')
      .first()
      .isVisible({ timeout: 500 })
      .catch(() => false);

    if (hasLoginNavBtn) {
      return { isLoggedIn: false, reason: 'Terdapat tombol Masuk/Login di header navbar' };
    }

    // 3. Cek indikator pengguna login di header/navbar (avatar, profil, role aktif, logout)
    const profileIndicators = page
      .locator(
        'button:has-text("Role Aktif"), [data-testid="user-profile"], header button[aria-haspopup="menu"], button:has([aria-label="User"]), header div[role="button"]:has(img), header button:has-text("Logout"), button:has-text("Keluar")'
      )
      .first();

    const hasProfile = await profileIndicators.isVisible({ timeout: 800 }).catch(() => false);
    if (hasProfile) {
      const text = await profileIndicators.innerText().catch(() => '');
      return {
        isLoggedIn: true,
        usernameOrRole: text.replace(/\s+/g, ' ').trim(),
        reason: 'Elemen profil/role aktif terdeteksi di navbar'
      };
    }

    // 4. Cek keberadaan cookie sesi autentikasi
    const cookies = await page.context().cookies();
    const hasAuthCookie = cookies.some(
      (c) =>
        c.name.includes('next-auth.session-token') ||
        c.name.includes('__Secure-next-auth') ||
        c.name.includes('session') ||
        c.name.includes('token')
    );

    if (hasAuthCookie && !isLoginPage) {
      return { isLoggedIn: true, reason: 'Cookie sesi autentikasi terdeteksi aktif' };
    }

    return { isLoggedIn: false, reason: 'Tidak ditemukan bukti sesi aktif' };
  } catch {
    return { isLoggedIn: false, reason: 'Gagal melakukan verifikasi status sesi' };
  }
}

/**
 * Otomatisasi Login Lengkap ke Portal SDI:
 * 1. CEK DULU APAKAH SUDAH LOGIN ATAU BELUM
 * 2. Jika sudah login -> catat dan langsung lanjutkan automasi
 * 3. Jika belum -> buka form login, input kredensial, verifikasi popup & terms
 * 4. Verifikasi akhir: pastikan benar-benar berhasil login sebelum melanjutkan automasi
 */
export async function performLogin(
  page: Page,
  logger: StepLogger,
  credentials: LoginCredentials,
  moduleCode: ModuleCode = 'AUTH'
) {
  const roleLabel = credentials.roleName ? ` [${credentials.roleName}]` : '';

  // 1. CEK DULU APAKAH SUDAH LOGIN ATAU BELUM
  const initialCheck = await checkIsLoggedIn(page);
  if (initialCheck.isLoggedIn) {
    const checkStep = logger.logProgress(
      moduleCode,
      'VERIFY',
      '#session-check',
      `Pengecekan Status Sesi${roleLabel}: Sudah Login`
    );
    await logger.markSuccessWithCapture(
      page,
      checkStep,
      `Sesi login aktif terdeteksi (${initialCheck.reason}) ➔ Lanjutkan automasi`
    );
    return;
  }

  // 2. JIKA BELUM LOGIN, BUKA HALAMAN FORM LOGIN
  const stepIdx = logger.logProgress(
    moduleCode,
    'NAVIGATE',
    '#page-login',
    `Membuka form login${roleLabel}: ${credentials.username}`
  );

  await safeNavigate(page, `${BASE_URL}/login`, undefined, moduleCode, {
    waitUntil: 'domcontentloaded',
    timeoutMs: 45000
  });
  await page.waitForTimeout(1000);

  // Cek apakah halaman login otomatis me-redirect karena ada sesi tersimpan
  const redirectCheck = await checkIsLoggedIn(page);
  if (redirectCheck.isLoggedIn) {
    await logger.markSuccessWithCapture(page, stepIdx, `Sesi aktif terdeteksi setelah navigasi ➔ Lanjutkan automasi`);
    return;
  }

  // 3. ISI EMAIL / USERNAME & PASSWORD
  const emailLoc = page.locator('#email').first();
  await fillLocatorWithLog(page, logger, moduleCode, emailLoc, credentials.username, 'Email / Username', '#email');
  const passwordLoc = page.locator('input[type="password"]').first();
  await fillLocatorWithLog(page, logger, moduleCode, passwordLoc, credentials.password, 'Kata Sandi', 'input[type="password"]');
  await page.waitForTimeout(500);

  // 4. SUBMIT FORM LOGIN
  const loginBtnLoc = page.locator('button[type="submit"]:has-text("Login"), button[type="submit"]:has-text("Masuk")').first();
  await clickLocatorWithLog(page, logger, moduleCode, loginBtnLoc, 'Login', undefined, 'button[type="submit"]');

  // 5. SCROLL TERMS & KETENTUAN JIKA MUNCUL LALU KLIK CONTINUE (race dengan redirect login)
  const termsDialog = page.locator('[role="dialog"]').first();
  const outcome = await Promise.race([
    page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 25000 }).then(() => 'redirected' as const),
    termsDialog.waitFor({ state: 'visible', timeout: 25000 }).then(() => 'terms' as const)
  ]).catch(() => 'timeout' as const);

  if (outcome === 'terms') {
    console.log('[performLogin] Terms dialog terdeteksi ➔ Menggulir dokumen ketentuan...');
    await page.evaluate(() => {
      const d = document.querySelector('[role="dialog"]');
      const ps = d?.querySelectorAll('p, li');
      if (ps && ps.length > 0) {
        ps[ps.length - 1].scrollIntoView();
      }
    }).catch(() => {});
    await page.waitForTimeout(400);

    const continueBtn = page.locator('[role="dialog"] button:has-text("Continue"), [role="dialog"] button:has-text("Lanjutkan")').first();
    if (await continueBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
      console.log('[performLogin] Mengklik tombol Continue...');
      await continueBtn.click().catch(async () => {
        await continueBtn.click({ force: true });
      });
    }
    await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 20000 }).catch(() => {});
  }

  // 6. TUNGGU HALAMAN STABIL PASCA REDIRECT
  await page.waitForLoadState('domcontentloaded').catch(() => {});
  await page.waitForTimeout(600);

  // 7. JIKA MASIH DI HALAMAN LOGIN, CEK APAKAH MUNCUL PESAN KESALAHAN FORM LOGIN
  if (page.url().includes('/login')) {
    const errorAlert = page
      .locator('form [role="alert"], form .text-destructive, form .text-red-500, p.text-destructive, p:has-text("salah")')
      .first();

    if (await errorAlert.isVisible().catch(() => false)) {
      const errorText = (await errorAlert.innerText().catch(() => '')).trim();
      if (errorText.length > 0 && !errorText.toLowerCase().includes('terms') && !errorText.toLowerCase().includes('ketentuan') && !errorText.toLowerCase().includes('ganti kerugian')) {
        throw new Error(
          `Login GAGAL untuk ${credentials.username}: "${errorText}". Periksa username dan password di file .env.`
        );
      }
    }
  }

  // 8. TANGANI POPUP PERINGATAN KATA SANDI (KLIK MENGERTI LALU JEDA 2-4 DETIK)
  await safeDismissUnexpectedPopups(page, logger, moduleCode);

  // 9. VERIFIKASI AKHIR APAKAH BENAR-BENAR BERHASIL LOGIN
  const finalCheck = await checkIsLoggedIn(page);
  if (!finalCheck.isLoggedIn && page.url().includes('/login')) {
    throw new Error(
      `Login GAGAL: Browser masih berada di rute login (${page.url()}). Autentikasi belum berhasil sehingga automasi form tidak dapat dilanjutkan. Pastikan kredensial di .env valid.`
    );
  }

  await logger.markSuccessWithCapture(page, stepIdx, `Berhasil Login sebagai ${credentials.username} ➔ Lanjutkan automasi`);
}

/**
 * Logout dari sesi aktif
 */
export async function performLogout(page: Page) {
  try {
    await safeNavigate(page, `${BASE_URL}/api/auth/signout`, undefined, 'A', {
      waitUntil: 'domcontentloaded',
      timeoutMs: 10000
    });
    const signoutBtn = page.locator('button[type="submit"]:has-text("Sign out")');
    if (await signoutBtn.isVisible()) {
      await signoutBtn.click();
      await page.waitForURL((url) => url.pathname.includes('/login'), { timeout: 10000 }).catch(() => {});
    }
  } catch {
    // Ignore error saat signout
  }
}
