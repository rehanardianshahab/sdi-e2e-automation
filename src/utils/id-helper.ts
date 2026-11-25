import { Page } from 'playwright';
import { StepLogger, ModuleCode } from './step-logger.js';
import { safeDismissUnexpectedPopups, safeNavigate } from './page-error-guard.js';

/**
 * Mendeteksi popup/modal tak terduga (misal warning, info, promo, session dialog)
 * dan otomatis mencari serta menekan tombol close/dismiss/batal/silang,
 * DENGAN proteksi agar TIDAK menutup modal form aktif.
 */
export async function dismissUnexpectedPopups(
  page: Page,
  logger?: StepLogger,
  moduleCode: ModuleCode = 'A',
  expectedPath?: string
) {
  await safeDismissUnexpectedPopups(page, logger, moduleCode, expectedPath);
}

/**
 * Memastikan browser berada pada halaman/URL yang diharapkan.
 * Jika URL saat ini melenceng atau tidak sesuai target, otomatis kembali (navigate ulang) ke halaman yang benar
 * menggunakan safeNavigate (mencegah timeout networkidle hanging).
 */
export async function ensureCorrectPage(
  page: Page,
  expectedPathOrUrl: string,
  logger?: StepLogger,
  moduleCode: ModuleCode = 'A'
) {
  await safeDismissUnexpectedPopups(page, logger, moduleCode, expectedPathOrUrl);

  const currentUrl = page.url();
  const isMatch = currentUrl.includes(expectedPathOrUrl);

  if (!isMatch) {
    const baseUrl = (process.env.BASE_URL || 'https://fe-staging.data.go.id').replace(/\/$/, '');
    const fullTarget = expectedPathOrUrl.startsWith('http')
      ? expectedPathOrUrl
      : `${baseUrl}${expectedPathOrUrl.startsWith('/') ? '' : '/'}${expectedPathOrUrl}`;

    if (logger) {
      await safeNavigate(page, fullTarget, logger, moduleCode, {
        stepDescription: `Halaman melenceng (${currentUrl}) ➔ Mengembalikan navigasi ke: ${fullTarget}`,
        waitUntil: 'domcontentloaded'
      });
    } else {
      await safeNavigate(page, fullTarget, undefined, moduleCode, {
        waitUntil: 'domcontentloaded'
      });
    }
  }
}

function normalizeSelector(elementId: string): string {
  if (
    elementId.startsWith('#') ||
    elementId.startsWith('.') ||
    elementId.startsWith('[') ||
    elementId.includes(':') ||
    elementId.includes(',') ||
    elementId.includes(' ') ||
    elementId.includes('>')
  ) {
    return elementId;
  }
  return `#${elementId}`;
}

function sanitizeInputValue(label: string, value: string): string {
  if (/password|kata\s*sandi|secret|token/i.test(label)) {
    return '••••••••';
  }
  return value.length > 120 ? `${value.slice(0, 117)}...` : value;
}

const DEFAULT_ACTION_TIMEOUT_MS = Number(process.env.ACTION_TIMEOUT_MS || 65000);

export async function fillById(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  elementId: string,
  value: string,
  fieldLabel: string,
  expectedPath?: string
) {
  if (expectedPath) {
    await ensureCorrectPage(page, expectedPath, logger, moduleCode);
  } else {
    await safeDismissUnexpectedPopups(page, logger, moduleCode, expectedPath);
  }

  const selector = normalizeSelector(elementId);
  const stepIndex = logger.logProgress(
    moduleCode,
    'FILL_INPUT',
    selector,
    `Mengisi ${fieldLabel} (${selector})`,
    { fieldLabel, inputValue: sanitizeInputValue(fieldLabel, value) }
  );

  const locator = page.locator(selector).first();
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await locator.fill(value);

  await logger.markSuccessWithCapture(
    page,
    stepIndex,
    `Terisi "${value.slice(0, 15)}..." ➔ Lanjut`,
    locator
  );
}

export async function clickById(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  elementId: string,
  actionLabel: string,
  successMessage = 'Berhasil diklik ➔ Lanjut',
  expectedPath?: string
) {
  if (expectedPath) {
    await ensureCorrectPage(page, expectedPath, logger, moduleCode);
  } else {
    await safeDismissUnexpectedPopups(page, logger, moduleCode, expectedPath);
  }

  const selector = normalizeSelector(elementId);
  const stepIndex = logger.logProgress(
    moduleCode,
    'CLICK_BUTTON',
    selector,
    `Klik ${actionLabel} (${selector})`,
    { fieldLabel: actionLabel }
  );

  const locator = page.locator(selector).first();
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await logger.captureStep(page, stepIndex, locator);

  try {
    await locator.click({ timeout: DEFAULT_ACTION_TIMEOUT_MS });
  } catch (err: any) {
    if (err.message.includes('intercepts pointer events') || err.message.includes('Timeout')) {
      await page.waitForTimeout(300);
      await locator.click({ force: true });
    } else {
      throw err;
    }
  }

  logger.markSuccess(stepIndex, `${successMessage}`);
}

export async function selectById(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  elementId: string,
  optionLabel: string,
  fieldLabel: string,
  expectedPath?: string
) {
  if (expectedPath) {
    await ensureCorrectPage(page, expectedPath, logger, moduleCode);
  } else {
    await safeDismissUnexpectedPopups(page, logger, moduleCode);
  }

  const selector = normalizeSelector(elementId);
  const stepIndex = logger.logProgress(
    moduleCode,
    'SELECT_OPTION',
    selector,
    `Pilih "${optionLabel}" di ${fieldLabel}`,
    { fieldLabel, inputValue: optionLabel }
  );

  const locator = page.locator(selector).first();
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await locator.selectOption({ label: optionLabel });

  await logger.markSuccessWithCapture(
    page,
    stepIndex,
    `"${optionLabel.slice(0, 15)}..." terpilih ➔ Lanjut`,
    locator
  );
}

/**
 * Mengisi field menggunakan Playwright Locator langsung sekaligus mencatat langkah
 * beserta nama label DOM dan screenshot ke StepLogger.
 */
export async function fillLocatorWithLog(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  locator: import('playwright').Locator,
  value: string,
  fallbackLabel: string,
  selectorHint?: string
) {
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  const stepIndex = logger.logProgress(
    moduleCode,
    'FILL_INPUT',
    selectorHint || fallbackLabel,
    `Mengisi ${fallbackLabel}`,
    { fieldLabel: fallbackLabel, inputValue: sanitizeInputValue(fallbackLabel, value) }
  );
  await locator.fill(value);
  await logger.markSuccessWithCapture(
    page,
    stepIndex,
    `Terisi "${value.slice(0, 25)}${value.length > 25 ? '...' : ''}"`,
    locator
  );
}

/**
 * Mengklik elemen menggunakan Playwright Locator langsung sekaligus mencatat langkah
 * beserta nama label tombol dan screenshot ke StepLogger.
 */
export async function clickLocatorWithLog(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  locator: import('playwright').Locator,
  fallbackLabel: string,
  clickOptions?: { force?: boolean; timeout?: number },
  selectorHint?: string
) {
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  const stepIndex = logger.logProgress(
    moduleCode,
    'CLICK_BUTTON',
    selectorHint || fallbackLabel,
    `Klik ${fallbackLabel}`,
    { fieldLabel: fallbackLabel }
  );
  await logger.captureStep(page, stepIndex, locator);
  await locator.click(clickOptions);
  logger.markSuccess(stepIndex, `Berhasil diklik ➔ Lanjut`);
}

/**
 * Memilih opsi dropdown <select> menggunakan Playwright Locator sekaligus mencatat
 * langkah beserta nama label DOM dan screenshot ke StepLogger.
 */
export async function selectLocatorWithLog(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  locator: import('playwright').Locator,
  option: Parameters<import('playwright').Locator['selectOption']>[0],
  fallbackLabel: string,
  selectorHint?: string
) {
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  const optDisplay =
    typeof option === 'string'
      ? option
      : (option as { label?: string; value?: string; index?: number }).label ??
        (option as { value?: string }).value ??
        `index:${(option as { index?: number }).index ?? 0}`;
  const stepIndex = logger.logProgress(
    moduleCode,
    'SELECT_OPTION',
    selectorHint || fallbackLabel,
    `Pilih "${optDisplay}" di ${fallbackLabel}`,
    { fieldLabel: fallbackLabel, inputValue: String(optDisplay) }
  );
  await locator.selectOption(option);
  await locator.dispatchEvent('change').catch(() => {});
  await logger.markSuccessWithCapture(
    page,
    stepIndex,
    `"${String(optDisplay).slice(0, 25)}" terpilih`,
    locator
  );
}
