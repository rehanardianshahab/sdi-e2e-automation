import { Page, Locator } from 'playwright';
import { StepLogger, ModuleCode } from './step-logger.js';
import { safeDismissUnexpectedPopups, safeNavigate } from './page-error-guard.js';
import { BASE_URL, PLAYWRIGHT_RUNTIME } from '../config/env.js';
import { humanFillLocator, moveMouseToLocator, visualPause } from './visual-cursor.js';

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
    const fullTarget = expectedPathOrUrl.startsWith('http')
      ? expectedPathOrUrl
      : `${BASE_URL}${expectedPathOrUrl.startsWith('/') ? '' : '/'}${expectedPathOrUrl}`;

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

const DEFAULT_ACTION_TIMEOUT_MS = PLAYWRIGHT_RUNTIME.actionTimeoutMs;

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
  await humanFillLocator(page, locator, value, fieldLabel);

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
  await moveMouseToLocator(page, locator, `🖱️ Klik: ${actionLabel}`);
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
  await humanFillLocator(page, locator, value, fallbackLabel);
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
  await moveMouseToLocator(page, locator, `🖱️ Klik: ${fallbackLabel}`);
  const stepIndex = logger.logProgress(
    moduleCode,
    'CLICK_BUTTON',
    selectorHint || fallbackLabel,
    `Klik ${fallbackLabel}`,
    { fieldLabel: fallbackLabel }
  );
  await logger.captureStep(page, stepIndex, locator);
  await locator.click(clickOptions);
  await visualPause(page, 0.7);
  logger.markSuccess(stepIndex, `Berhasil diklik ➔ Lanjut`);
}

export interface AdvanceDropdownSelectOptions {
  /** Search query opsional jika AdvanceDropdown memiliki input pencarian */
  searchText?: string;
  /** Jika true, pilih opsi pertama yang tersedia apabila target text tidak ditemukan */
  fallbackFirst?: boolean;
  /** Index opsi (0-based) jika memilih berdasarkan posisi */
  index?: number;
  /** Timeout menunggu trigger & opsi */
  timeoutMs?: number;
  /** Label untuk logging */
  fieldLabel?: string;
  logger?: StepLogger;
  moduleCode?: ModuleCode;
}

/**
 * Helper universal untuk memilih opsi pada komponen <AdvanceDropdown> (Radix Popover combobox),
 * Radix <Select>, maupun native HTML <select>.
 * Mengembalikan teks opsi yang terpilih, atau string kosong jika gagal/kosong.
 */
export async function selectAdvanceDropdown(
  page: Page,
  triggerOrSelector: string | Locator,
  targetText?: string,
  options: AdvanceDropdownSelectOptions = {}
): Promise<string> {
  const timeoutMs = options.timeoutMs ?? 12000;
  const fallbackFirst = options.fallbackFirst ?? true;
  const trigger =
    typeof triggerOrSelector === 'string'
      ? page.locator(normalizeSelector(triggerOrSelector)).first()
      : triggerOrSelector;

  await trigger.waitFor({ state: 'visible', timeout: timeoutMs });
  await trigger.scrollIntoViewIfNeeded().catch(() => {});

  const tagName = await trigger.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'button');

  // 1. Fallback Native <select>
  if (tagName === 'select') {
    if (targetText) {
      await trigger
        .selectOption({ label: targetText })
        .catch(() => trigger.selectOption({ value: targetText }))
        .catch(() => trigger.selectOption({ index: options.index ?? 1 }));
    } else if (options.index !== undefined) {
      await trigger.selectOption({ index: options.index });
    }
    await trigger.dispatchEvent('change').catch(() => {});
    const val = await trigger.inputValue().catch(() => targetText || '');
    return val;
  }

  // 2. Cek apakah AdvanceDropdown sedang disabled
  const isDisabled = await trigger.isDisabled().catch(() => false);
  if (isDisabled) {
    return '';
  }

  // Cek jika nilai target sudah terpilih saat ini
  const currentText = (await trigger.innerText().catch(() => '')).trim();
  if (
    targetText &&
    currentText &&
    currentText.toLowerCase() === targetText.trim().toLowerCase()
  ) {
    return currentText;
  }

  // Ambil id trigger untuk mencari input search spesifik (`#${id}-search`) & opsi (`#${id}-option-...`)
  const triggerId = (await trigger.getAttribute('id').catch(() => '')) || '';

  // Buka popover
  await moveMouseToLocator(page, trigger, `📋 Pilih: ${options.fieldLabel || triggerId || 'Dropdown'}`);
  await trigger.click();

  // Tunggu listbox / opsi muncul (atau loading selesai)
  const searchSelector = triggerId
    ? `#${triggerId}-search`
    : '[data-radix-popper-content-wrapper] input[type="text"], [role="dialog"] input[placeholder*="Cari" i]';
  const searchInput = page.locator(searchSelector).first();
  const hasSearch = await searchInput
    .waitFor({ state: 'visible', timeout: 1200 })
    .then(() => true)
    .catch(() => false);

  const queryToType = options.searchText ?? targetText;
  if (hasSearch && queryToType) {
    await searchInput.fill('');
    await searchInput.fill(queryToType);
    await page.waitForTimeout(350);
  }

  // Scope opsi: prioritaskan option milik triggerId ini jika ada, lalu fallback ke [role="option"] yang visible
  const optionLocator = triggerId
    ? page.locator(`[id^="${triggerId}-option-"], [role="listbox"] [role="option"]`)
    : page.locator('[role="listbox"] [role="option"], [role="option"]');

  // Tunggu minimal 1 opsi visible
  const hasAnyOption = await optionLocator
    .first()
    .waitFor({ state: 'visible', timeout: Math.min(timeoutMs, 6000) })
    .then(() => true)
    .catch(() => false);

  if (!hasAnyOption && hasSearch && queryToType) {
    // Bersihkan search jika tidak ada hasil dan fallbackFirst diizinkan
    if (fallbackFirst) {
      await searchInput.fill('');
      await page.waitForTimeout(350);
    }
  }

  let pickedText = '';

  if (targetText) {
    const escaped = targetText.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const exactMatch = optionLocator.filter({ hasText: new RegExp(`^\\s*${escaped}\\s*$`, 'i') }).first();
    const partialMatch = optionLocator.filter({ hasText: new RegExp(escaped, 'i') }).first();

    if (await exactMatch.isVisible({ timeout: 1200 }).catch(() => false)) {
      pickedText = (await exactMatch.innerText().catch(() => targetText)).trim();
      await exactMatch.scrollIntoViewIfNeeded().catch(() => {});
      await moveMouseToLocator(page, exactMatch, `📋 Pilih: ${pickedText.slice(0, 40)}`);
      await exactMatch.click();
    } else if (await partialMatch.isVisible({ timeout: 1200 }).catch(() => false)) {
      pickedText = (await partialMatch.innerText().catch(() => targetText)).trim();
      await partialMatch.scrollIntoViewIfNeeded().catch(() => {});
      await moveMouseToLocator(page, partialMatch, `📋 Pilih: ${pickedText.slice(0, 40)}`);
      await partialMatch.click();
    } else if (fallbackFirst) {
      const idx = options.index ?? 0;
      const fallbackOpt = optionLocator.nth(idx);
      if (await fallbackOpt.isVisible({ timeout: 1500 }).catch(() => false)) {
        pickedText = (await fallbackOpt.innerText().catch(() => '')).trim();
        await moveMouseToLocator(page, fallbackOpt, `📋 Pilih: ${pickedText.slice(0, 40)}`);
        await fallbackOpt.click();
      } else {
        const firstOpt = optionLocator.first();
        if (await firstOpt.isVisible({ timeout: 1000 }).catch(() => false)) {
          pickedText = (await firstOpt.innerText().catch(() => '')).trim();
          await moveMouseToLocator(page, firstOpt, `📋 Pilih: ${pickedText.slice(0, 40)}`);
          await firstOpt.click();
        }
      }
    }
  } else {
    const idx = options.index ?? 0;
    const targetOpt = optionLocator.nth(idx);
    if (await targetOpt.isVisible({ timeout: 2500 }).catch(() => false)) {
      pickedText = (await targetOpt.innerText().catch(() => '')).trim();
      await targetOpt.scrollIntoViewIfNeeded().catch(() => {});
      await moveMouseToLocator(page, targetOpt, `📋 Pilih: ${pickedText.slice(0, 40)}`);
      await targetOpt.click();
    } else {
      const firstOpt = optionLocator.first();
      if (await firstOpt.isVisible({ timeout: 1500 }).catch(() => false)) {
        pickedText = (await firstOpt.innerText().catch(() => '')).trim();
        await moveMouseToLocator(page, firstOpt, `📋 Pilih: ${pickedText.slice(0, 40)}`);
        await firstOpt.click();
      }
    }
  }

  if (pickedText) {
    await visualPause(page, 0.5);
    // Untuk AdvanceDropdown mode `multiple` (mis. Tema Dataset), popover tetap terbuka setelah klik opsi.
    // Tutup popover dengan Escape agar tidak menutupi field di bawahnya.
    const stillOpen = await page
      .locator(triggerId ? `#${triggerId}-search, [id^="${triggerId}-option-"]` : '[role="listbox"]')
      .first()
      .isVisible({ timeout: 300 })
      .catch(() => false);
    if (stillOpen) {
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(150);
    }
  } else {
    // Pastikan popover tertutup jika gagal memilih
    await page.keyboard.press('Escape').catch(() => {});
  }

  if (options.logger && pickedText) {
    const stepIdx = options.logger.logProgress(
      options.moduleCode || 'C',
      'SELECT_OPTION',
      typeof triggerOrSelector === 'string' ? triggerOrSelector : `#${triggerId || 'dropdown'}`,
      `Pilih "${pickedText}" di ${options.fieldLabel || triggerId || 'Dropdown'}`,
      { fieldLabel: options.fieldLabel || triggerId, inputValue: pickedText }
    );
    await options.logger.markSuccessWithCapture(
      page,
      stepIdx,
      `"${pickedText.slice(0, 30)}" terpilih`,
      trigger
    );
  }

  return pickedText;
}

/**
 * Memilih beberapa opsi sekaligus pada komponen <AdvanceDropdown multiple>
 * (mis. Tema Dataset di Step 1 Registrasi Data): membuka popover sekali,
 * memilih setiap target secara berurutan, lalu menutup popover dengan Escape.
 */
export async function selectAdvanceDropdownMultiple(
  page: Page,
  triggerOrSelector: string | Locator,
  targets: string[],
  options: Omit<AdvanceDropdownSelectOptions, 'searchText' | 'index'> = {}
): Promise<string[]> {
  const timeoutMs = options.timeoutMs ?? 12000;
  const trigger =
    typeof triggerOrSelector === 'string'
      ? page.locator(normalizeSelector(triggerOrSelector)).first()
      : triggerOrSelector;

  await trigger.waitFor({ state: 'visible', timeout: timeoutMs });
  await trigger.scrollIntoViewIfNeeded().catch(() => {});

  const isDisabled = await trigger.isDisabled().catch(() => false);
  if (isDisabled) return [];

  const uniqueTargets = Array.from(
    new Set(targets.map((t) => t.trim()).filter(Boolean))
  );
  if (uniqueTargets.length === 0) return [];

  const triggerId = (await trigger.getAttribute('id').catch(() => '')) || '';
  const initialText = (await trigger.innerText().catch(() => '')).toLowerCase();

  // Buka popover sekali
  await moveMouseToLocator(page, trigger, `📋 Pilih Multiple: ${options.fieldLabel || triggerId || 'Dropdown'}`);
  await trigger.click();

  const searchSelector = triggerId
    ? `#${triggerId}-search`
    : '[data-radix-popper-content-wrapper] input[type="text"], [role="dialog"] input[placeholder*="Cari" i]';
  const searchInput = page.locator(searchSelector).first();
  const hasSearch = await searchInput
    .waitFor({ state: 'visible', timeout: 1200 })
    .then(() => true)
    .catch(() => false);

  const optionLocator = triggerId
    ? page.locator(`[id^="${triggerId}-option-"], [role="listbox"] [role="option"]`)
    : page.locator('[role="listbox"] [role="option"], [role="option"]');

  await optionLocator.first().waitFor({ state: 'visible', timeout: Math.min(timeoutMs, 6000) }).catch(() => {});

  const pickedList: string[] = [];

  for (const target of uniqueTargets) {
    // Lewati jika sudah terpilih sebelumnya agar tidak ter-toggle off
    if (initialText.includes(target.toLowerCase())) {
      pickedList.push(target);
      continue;
    }

    if (hasSearch) {
      await searchInput.fill('');
      await searchInput.fill(target);
      await page.waitForTimeout(250);
    }

    const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const exactMatch = optionLocator.filter({ hasText: new RegExp(`^\\s*${escaped}\\s*$`, 'i') }).first();
    const partialMatch = optionLocator.filter({ hasText: new RegExp(escaped, 'i') }).first();

    let clickedText = '';
    if (await exactMatch.isVisible({ timeout: 1200 }).catch(() => false)) {
      clickedText = (await exactMatch.innerText().catch(() => target)).trim();
      await exactMatch.scrollIntoViewIfNeeded().catch(() => {});
      await moveMouseToLocator(page, exactMatch, `☑️ Pilih Tema: ${clickedText.slice(0, 35)}`);
      await exactMatch.click();
    } else if (await partialMatch.isVisible({ timeout: 1000 }).catch(() => false)) {
      clickedText = (await partialMatch.innerText().catch(() => target)).trim();
      await partialMatch.scrollIntoViewIfNeeded().catch(() => {});
      await moveMouseToLocator(page, partialMatch, `☑️ Pilih Tema: ${clickedText.slice(0, 35)}`);
      await partialMatch.click();
    }

    if (clickedText) {
      pickedList.push(clickedText);
      await visualPause(page, 0.35);
    }
  }

  // Fallback: jika tidak ada satupun yang cocok, pilih 2 opsi pertama dari daftar
  if (pickedList.length === 0 && (options.fallbackFirst ?? true)) {
    if (hasSearch) {
      await searchInput.fill('');
      await page.waitForTimeout(250);
    }
    const totalOpts = await optionLocator.count().catch(() => 0);
    for (let i = 0; i < Math.min(2, totalOpts); i++) {
      const opt = optionLocator.nth(i);
      if (await opt.isVisible({ timeout: 800 }).catch(() => false)) {
        const txt = (await opt.innerText().catch(() => '')).trim();
        await moveMouseToLocator(page, opt, `☑️ Pilih: ${txt.slice(0, 35)}`);
        await opt.click();
        if (txt) pickedList.push(txt);
        await visualPause(page, 0.3);
      }
    }
  }

  // Tutup popover setelah semua opsi multiple terpilih
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(150);

  if (options.logger && pickedList.length > 0) {
    const joined = pickedList.join(', ');
    const stepIdx = options.logger.logProgress(
      options.moduleCode || 'C',
      'SELECT_OPTION',
      typeof triggerOrSelector === 'string' ? triggerOrSelector : `#${triggerId || 'dropdown'}`,
      `Pilih Multiple (${pickedList.length}) "${joined}" di ${options.fieldLabel || triggerId || 'Dropdown'}`,
      { fieldLabel: options.fieldLabel || triggerId, inputValue: joined }
    );
    await options.logger.markSuccessWithCapture(
      page,
      stepIdx,
      `${pickedList.length} opsi terpilih (${joined.slice(0, 35)})`,
      trigger
    );
  }

  return pickedList;
}

/**
 * Memilih opsi dropdown (<select> native maupun <AdvanceDropdown>) menggunakan Playwright Locator
 * sekaligus mencatat langkah beserta nama label DOM dan screenshot ke StepLogger.
 */
export async function selectLocatorWithLog(
  page: Page,
  logger: StepLogger,
  moduleCode: ModuleCode,
  locator: Locator,
  option: Parameters<Locator['selectOption']>[0],
  fallbackLabel: string,
  selectorHint?: string
) {
  await locator.waitFor({ state: 'visible', timeout: DEFAULT_ACTION_TIMEOUT_MS });
  await locator.scrollIntoViewIfNeeded().catch(() => {});

  const optObj =
    typeof option === 'string'
      ? { label: option }
      : (option as { label?: string; value?: string; index?: number });
  const optDisplay = optObj.label ?? optObj.value ?? `index:${optObj.index ?? 0}`;

  const stepIndex = logger.logProgress(
    moduleCode,
    'SELECT_OPTION',
    selectorHint || fallbackLabel,
    `Pilih "${optDisplay}" di ${fallbackLabel}`,
    { fieldLabel: fallbackLabel, inputValue: String(optDisplay) }
  );

  const tagName = await locator.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'button');
  if (tagName === 'select') {
    await locator.selectOption(option);
    await locator.dispatchEvent('change').catch(() => {});
  } else {
    const picked = await selectAdvanceDropdown(page, locator, optObj.label ?? optObj.value, {
      index: optObj.index,
      fallbackFirst: true
    });
    if (!picked) {
      throw new Error(`Opsi "${optDisplay}" tidak ditemukan pada dropdown ${fallbackLabel}`);
    }
  }

  await logger.markSuccessWithCapture(
    page,
    stepIndex,
    `"${String(optDisplay).slice(0, 25)}" terpilih`,
    locator
  );
}
