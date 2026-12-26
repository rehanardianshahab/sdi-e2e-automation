import { Page } from 'playwright';
import { StepLogger, ModuleCode } from './step-logger.js';
import { ACCOUNTS } from '../config/env.js';
import { moveMouseToLocator, visualPause } from './visual-cursor.js';

/**
 * Helper pemetaan instansi Pemohon dan instansi Penyedia (Target).
 * Pasangan akun utama:
 * 1. Pemohon  : KEMENTERIAN DALAM NEGERI - exchange@test.kemendagri.go.id
 * 2. Penyedia : BADAN RISET DAN INOVASI NASIONAL (BRIN) - walidata.de.produsen@yopmail.com
 */
export interface InstansiContext {
  loginEmail: string;
  loginInstansiName: string;
  loginInstansiId: number;
  targetInstansi: string;
  targetInstansiId: number;
  targetKeywords: string[];
  targetProdusenData: string;
  targetWaliData: string;
  defaultTopic: string;
  targetLoginEmail: string;
  targetLoginPassword: string;
}

export const ALLOWED_INSTANSI = {
  KEMENDAGRI: {
    id: 36,
    name: 'Kementerian Dalam Negeri (Kemendagri)',
    targetName: 'KEMENTERIAN DALAM NEGERI',
    email: ACCOUNTS.penyedia.username,
    password: ACCOUNTS.penyedia.password,
    keywords: ['KEMENTERIAN DALAM NEGERI', 'Kementerian Dalam Negeri', 'Kemendagri', 'Dalam Negeri'],
    produsenData: 'Direktorat Jenderal Kependudukan dan Pencatatan Sipil',
    waliData: 'Pusat Data dan Informasi Kemendagri',
    topic: 'Data Terpadu Kependudukan dan Identitas Wilayah Kemendagri untuk Sinkronisasi Riset Nasional'
  },
  BRIN: {
    id: 0,
    name: 'Badan Riset dan Inovasi Nasional (BRIN)',
    targetName: 'BADAN RISET DAN INOVASI NASIONAL',
    email: ACCOUNTS.pemohon.username,
    password: ACCOUNTS.pemohon.password,
    keywords: ['BADAN RISET DAN INOVASI NASIONAL', 'Badan Riset dan Inovasi Nasional', 'BRIN', 'Riset dan Inovasi'],
    produsenData: 'Deputi Bidang Kebijakan Riset dan Inovasi',
    waliData: 'Pusat Data dan Informasi BRIN (Pusdatin BRIN)',
    topic: 'Data Terpadu Riset, Inovasi Teknologi, dan Indeks Daya Saing Daerah Nasional'
  }
} as const;

export function resolveInstansiContext(userEmail?: string): InstansiContext {
  const email = (
    userEmail ||
    ACCOUNTS.pemohon.username
  ).toLowerCase();

  const isBrin =
    email === ALLOWED_INSTANSI.BRIN.email.toLowerCase() ||
    email.includes('produsen') ||
    email.includes('brin');

  if (isBrin) {
    // Pemohon: BRIN -> Target Penyedia: Kemendagri
    return {
      loginEmail: email,
      loginInstansiName: ALLOWED_INSTANSI.BRIN.name,
      loginInstansiId: ALLOWED_INSTANSI.BRIN.id,
      targetInstansi: ALLOWED_INSTANSI.KEMENDAGRI.targetName,
      targetInstansiId: ALLOWED_INSTANSI.KEMENDAGRI.id,
      targetKeywords: [...ALLOWED_INSTANSI.KEMENDAGRI.keywords],
      targetProdusenData: ALLOWED_INSTANSI.KEMENDAGRI.produsenData,
      targetWaliData: ALLOWED_INSTANSI.KEMENDAGRI.waliData,
      defaultTopic: ALLOWED_INSTANSI.KEMENDAGRI.topic,
      targetLoginEmail: ALLOWED_INSTANSI.KEMENDAGRI.email,
      targetLoginPassword: ALLOWED_INSTANSI.KEMENDAGRI.password
    };
  }

  // Pemohon: Kemendagri -> Target Penyedia: BRIN
  return {
    loginEmail: email,
    loginInstansiName: ALLOWED_INSTANSI.KEMENDAGRI.name,
    loginInstansiId: ALLOWED_INSTANSI.KEMENDAGRI.id,
    targetInstansi: ALLOWED_INSTANSI.BRIN.targetName,
    targetInstansiId: ALLOWED_INSTANSI.BRIN.id,
    targetKeywords: [...ALLOWED_INSTANSI.BRIN.keywords],
    targetProdusenData: ALLOWED_INSTANSI.BRIN.produsenData,
    targetWaliData: ALLOWED_INSTANSI.BRIN.waliData,
    defaultTopic: ALLOWED_INSTANSI.BRIN.topic,
    targetLoginEmail: ALLOWED_INSTANSI.BRIN.email,
    targetLoginPassword: ALLOWED_INSTANSI.BRIN.password
  };
}

/**
 * Memilih instansi target secara ketat di AdvanceDropdown SDI (#button-kebutuhan-form-instansi-trigger).
 */
export async function selectStrictInstansi(
  page: Page,
  instansiCtx: InstansiContext,
  logger?: StepLogger,
  mod: ModuleCode = 'A'
): Promise<boolean> {
  const trigger = page.locator('#button-kebutuhan-form-instansi-trigger').first();
  await trigger.waitFor({ state: 'visible', timeout: 15000 });

  const currentText = (await trigger.innerText().catch(() => '')).trim();
  if (
    instansiCtx.targetKeywords.some((kw) =>
      currentText.toUpperCase().includes(kw.toUpperCase())
    )
  ) {
    if (logger) {
      await logger.markSuccessWithCapture(
        page,
        logger.logProgress(
          mod,
          'SELECT_OPTION',
          '#button-kebutuhan-form-instansi-trigger',
          `Instansi Target: ${currentText}`,
          { fieldLabel: 'Instansi Target', inputValue: currentText }
        ),
        `Instansi ${currentText} sudah terpilih`,
        trigger
      );
    }
    return true;
  }

  await moveMouseToLocator(page, trigger, `📋 Pilih Instansi: ${instansiCtx.targetInstansi}`);
  await trigger.click();

  const searchInput = page
    .locator(
      '#button-kebutuhan-form-instansi-trigger-search, #input-kebutuhan-form-instansi-search, [role="dialog"] input[placeholder*="Cari" i], input[placeholder*="Cari nama instansi" i]'
    )
    .first();
  const isSearchAvailable = await searchInput
    .waitFor({ state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false);

  let optionFound = false;
  let selectedOptionText = '';

  const targetRegex = new RegExp(
    instansiCtx.targetKeywords
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|'),
    'i'
  );

  if (isSearchAvailable) {
    const distinctTerms = Array.from(
      new Set([instansiCtx.targetInstansi, ...instansiCtx.targetKeywords])
    ).filter(Boolean);

    for (const term of distinctTerms) {
      if (optionFound) break;
      await searchInput.fill('');
      await searchInput.fill(term);

      const targetOption = page
        .locator('[role="option"], [id^="button-kebutuhan-form-instansi-trigger-option-"]')
        .filter({ hasText: targetRegex })
        .first();

      if (await targetOption.waitFor({ state: 'visible', timeout: 3500 }).then(() => true).catch(() => false)) {
        selectedOptionText = (await targetOption.innerText().catch(() => '')).trim();
        await targetOption.scrollIntoViewIfNeeded().catch(() => {});
        await moveMouseToLocator(page, targetOption, `📋 Pilih: ${selectedOptionText}`);
        await targetOption.click();
        await visualPause(page, 0.7);
        optionFound = true;
        break;
      }
    }
  } else {
    const targetOption = page
      .locator('[role="option"], [id^="button-kebutuhan-form-instansi-trigger-option-"]')
      .filter({ hasText: targetRegex })
      .first();

    if (await targetOption.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false)) {
      selectedOptionText = (await targetOption.innerText().catch(() => '')).trim();
      await targetOption.scrollIntoViewIfNeeded().catch(() => {});
      await targetOption.click();
      optionFound = true;
    }
  }

  if (!optionFound) {
    throw new Error(
      `[CRITICAL INSTANSI GUARD] Tidak ditemukan opsi untuk "${instansiCtx.targetInstansi}" di dropdown.`
    );
  }

  await page.waitForTimeout(300);

  const verifiedText = (await trigger.innerText().catch(() => '')).trim();
  const isVerified =
    instansiCtx.targetKeywords.some((kw) =>
      verifiedText.toUpperCase().includes(kw.toUpperCase())
    ) || verifiedText.toUpperCase().includes(instansiCtx.targetInstansi.toUpperCase());

  if (!isVerified) {
    throw new Error(
      `[CRITICAL INSTANSI GUARD] Instansi terpilih "${verifiedText}" bukan target "${instansiCtx.targetInstansi}".`
    );
  }

  if (logger) {
    await logger.markSuccessWithCapture(
      page,
      logger.logProgress(
        mod,
        'SELECT_OPTION',
        '#button-kebutuhan-form-instansi-trigger',
        `Pilih Instansi Target: ${selectedOptionText || verifiedText}`,
        { fieldLabel: 'Instansi Target', inputValue: verifiedText }
      ),
      `Instansi Target terpilih: ${verifiedText}`,
      trigger
    );
  }

  return true;
}
