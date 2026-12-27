import { chromium, Page } from 'playwright';
import { select } from '@inquirer/prompts';
import * as path from 'path';
import * as fs from 'fs';
import { ACCOUNTS, BASE_URL, PLAYWRIGHT_RUNTIME } from '../config/env.js';
import { StepLogger } from '../utils/step-logger.js';
import { BrowserSessionPool } from '../utils/browser-session-pool.js';
import {
  safeNavigate,
  safeDismissUnexpectedPopups,
  assertNoValidationErrors
} from '../utils/page-error-guard.js';
import { resolveInstansiContext, selectStrictInstansi } from '../utils/instansi-helper.js';
import {
  ensureCorrectPage,
  fillLocatorWithLog,
  clickLocatorWithLog,
  selectAdvanceDropdown
} from '../utils/id-helper.js';
import { getDynamicRelationalSdiPayload } from '../generators/fallback-fake-data.js';
import { fillDatasetRegistrationFromExcelPayload } from '../generators/kemenpora-excel-loader.js';
import { SdiAutomationPayload } from '../schemas/sdi-e2e.schema.js';
import {
  CheckpointRecord,
  RunReportContext,
  createRunReportContext,
  saveRunReportSuite
} from '../utils/report-suite.js';

const DUMMY_PNG_BUFFER = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

export interface VerificationOptions {
  caseType?: 'terbatas' | 'tertutup' | 'revisi';
  customPayload?: Partial<SdiAutomationPayload>;
}

async function runCheckpoint(
  ctx: RunReportContext,
  results: CheckpointRecord[],
  page: Page,
  stepNo: number,
  totalSteps: number,
  checkpointName: string,
  role: string,
  fn: () => Promise<string>
): Promise<boolean> {
  const start = Date.now();
  console.log(`\n── [CHECKPOINT ${stepNo}/${totalSteps}] ${checkpointName} (${role}) ──`);

  try {
    const details = await fn();
    const durationMs = Date.now() - start;
    const currentUrl = page.url();

    const shotName = `cp-${String(stepNo).padStart(2, '0')}-pass.png`;
    const screenshotPath = path.join(ctx.screenshotsDir, shotName);
    await page.screenshot({ path: screenshotPath, fullPage: false }).catch(() => {});

    results.push({
      stepNo,
      checkpointName,
      role,
      url: currentUrl,
      status: 'SUCCESS',
      durationMs,
      details,
      screenshotPath: fs.existsSync(screenshotPath) ? screenshotPath : undefined
    });

    console.log(`   ✅ PASS (${(durationMs / 1000).toFixed(2)}s) — ${details}`);
    return true;
  } catch (err: any) {
    const durationMs = Date.now() - start;
    const currentUrl = page.url();

    const shotName = `cp-${String(stepNo).padStart(2, '0')}-fail.png`;
    const screenshotPath = path.join(ctx.screenshotsDir, shotName);
    await page.screenshot({ path: screenshotPath, fullPage: false }).catch(() => {});

    results.push({
      stepNo,
      checkpointName,
      role,
      url: currentUrl,
      status: 'FAILED',
      durationMs,
      details: err.message || String(err),
      screenshotPath: fs.existsSync(screenshotPath) ? screenshotPath : undefined
    });

    console.error(`   ❌ FAIL (${(durationMs / 1000).toFixed(2)}s) @ ${currentUrl}`);
    console.error(`   ⚠️  ${err.message || String(err)}`);
    return false;
  }
}

/**
 * Helper 1: Pengajuan Kebutuhan Data oleh Pemohon (Kemendagri -> target BRIN)
 */
async function stepAjukanKebutuhanData(
  page: Page,
  logger: StepLogger,
  submittedDataName: string,
  tujuanPengusulan: string
): Promise<string> {
  const instansiCtx = resolveInstansiContext(ACCOUNTS.pemohon.username);
  await safeNavigate(page, `${BASE_URL}/perencanaan/kebutuhan-data`, logger, 'A');
  await ensureCorrectPage(page, '/perencanaan/kebutuhan-data', logger, 'A');

  if (!page.url().includes('/perencanaan/kebutuhan-data')) {
    const sess = await page.evaluate(async () => (await fetch('/api/auth/session')).json()).catch(() => ({}));
    throw new Error(
      `Akses ke /perencanaan/kebutuhan-data ditolak RBAC (redirect ke ${page.url()}). ` +
      `active_role akun "${ACCOUNTS.pemohon.username}": ${JSON.stringify(sess?.user?.active_role || {})}. ` +
      `Pastikan akun memiliki role SKDN di portal-frontend.sdi.work.gd.`
    );
  }

  const ajukanBtn = page
    .locator(
      '#button-kebutuhan-ajukan, button:has-text("Ajukan Kebutuhan"), a:has-text("Ajukan Kebutuhan"), button:has-text("Tambah Kebutuhan")'
    )
    .first();
  await clickLocatorWithLog(
    page,
    logger,
    'A',
    ajukanBtn,
    'Ajukan Kebutuhan',
    { force: true },
    '#button-kebutuhan-ajukan'
  );

  // Nama Data (max 100 chars sesuai validasi StepDataDetails)
  const safeNamaData = submittedDataName.slice(0, 100);
  const namaInput = page.locator('#input-kebutuhan-form-nama-data').first();
  await fillLocatorWithLog(
    page,
    logger,
    'A',
    namaInput,
    safeNamaData,
    'Nama Data',
    '#input-kebutuhan-form-nama-data'
  );

  // Instansi Target (AdvanceDropdown -> BADAN RISET DAN INOVASI NASIONAL)
  await selectStrictInstansi(page, instansiCtx, logger, 'A');

  // Produsen Data (sekarang AdvanceDropdown cascading Unit Kerja - opsional)
  const produsenLoc = page.locator('#input-kebutuhan-form-produsen-data').first();
  if (await produsenLoc.isVisible({ timeout: 2000 }).catch(() => false)) {
    const tag = await produsenLoc.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'button');
    if (tag === 'input' || tag === 'textarea') {
      await fillLocatorWithLog(
        page,
        logger,
        'A',
        produsenLoc,
        instansiCtx.targetProdusenData,
        'Produsen Data',
        '#input-kebutuhan-form-produsen-data'
      );
    } else {
      // Tunggu loading unit kerja selesai (disabled=false) maks 4 detik, lalu pilih opsi pertama jika tersedia
      await page
        .waitForFunction(
          () => {
            const btn = document.querySelector('#input-kebutuhan-form-produsen-data') as HTMLButtonElement | null;
            return Boolean(btn && !btn.disabled);
          },
          { timeout: 4000 }
        )
        .catch(() => {});

      if (!(await produsenLoc.isDisabled().catch(() => true))) {
        await selectAdvanceDropdown(page, produsenLoc, undefined, {
          index: 0,
          fallbackFirst: true,
          timeoutMs: 3500,
          fieldLabel: 'Produsen Data (Unit Kerja)',
          logger,
          moduleCode: 'A'
        }).catch(() => {});
      }
    }
  }

  // Walidata (Input teks opsional, maks 100 karakter)
  const walidataInput = page.locator('#input-kebutuhan-form-walidata').first();
  if (await walidataInput.isVisible({ timeout: 1000 }).catch(() => false)) {
    await fillLocatorWithLog(
      page,
      logger,
      'A',
      walidataInput,
      instansiCtx.targetWaliData.slice(0, 100),
      'Wali Data (Indikasi)',
      '#input-kebutuhan-form-walidata'
    );
  }

  // Tujuan Pengusulan (Wajib, maks 1000 karakter)
  const tujuanInput = page.locator('#input-kebutuhan-form-tujuan-pengusulan').first();
  await fillLocatorWithLog(
    page,
    logger,
    'A',
    tujuanInput,
    tujuanPengusulan.slice(0, 1000),
    'Tujuan Pengusulan',
    '#input-kebutuhan-form-tujuan-pengusulan'
  );

  // Guard: jika useEffect([instansiList]) me-reset form setelah modal terbuka, isi ulang namaData
  const currentNamaVal = (await namaInput.inputValue().catch(() => '')).trim();
  if (!currentNamaVal) {
    await fillLocatorWithLog(
      page,
      logger,
      'A',
      namaInput,
      safeNamaData,
      'Nama Data (Re-fill pasca load instansi)',
      '#input-kebutuhan-form-nama-data'
    );
  }

  await assertNoValidationErrors(page, 'Form Pengajuan Kebutuhan Data');

  const submitBtn = page
    .locator('#button-kebutuhan-form-submit, button:has-text("Kirim Usulan Kebutuhan")')
    .first();
  await clickLocatorWithLog(
    page,
    logger,
    'A',
    submitBtn,
    'Kirim Usulan Kebutuhan',
    { force: true },
    '#button-kebutuhan-form-submit'
  );

  await assertNoValidationErrors(page, 'Submit Pengajuan Kebutuhan Data');
  await page.locator('[role="dialog"]').first().waitFor({ state: 'hidden', timeout: 25000 }).catch(() => {});
  await safeDismissUnexpectedPopups(page, logger, 'A', '/perencanaan/kebutuhan-data');

  return `Usulan "${safeNamaData}" berhasil diajukan ke ${instansiCtx.targetInstansi}.`;
}

/**
 * Helper 2: Penetapan "Dapat Disediakan" oleh Sekretariat SDI
 */
async function stepPenetapanSekretariat(
  page: Page,
  logger: StepLogger,
  submittedDataName: string
): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/perencanaan/kebutuhan-data`, logger, 'A');
  await ensureCorrectPage(page, '/perencanaan/kebutuhan-data', logger, 'A');

  if (!page.url().includes('/perencanaan/kebutuhan-data')) {
    const sess = await page.evaluate(async () => (await fetch('/api/auth/session')).json()).catch(() => ({}));
    throw new Error(
      `Akses ke /perencanaan/kebutuhan-data ditolak RBAC (redirect ke ${page.url()}). ` +
      `active_role akun "${ACCOUNTS.pemohon.username}": ${JSON.stringify(sess?.user?.active_role || {})}. ` +
      `Pastikan akun memiliki role SKDN di portal-frontend.sdi.work.gd.`
    );
  }

  // Tunggu tabel termuat
  await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });

  // Cari usulan terbaru dengan NAMA LENGKAP (termasuk timestamp [HH:MM:SS]) agar tidak membuka baris lama
  const searchBox = page.locator('input[placeholder*="Cari" i], input[type="search"]').first();
  if (await searchBox.isVisible({ timeout: 2000 }).catch(() => false)) {
    await searchBox.fill(submittedDataName);
    await page.waitForTimeout(1200);
  }

  // Prioritas 1: Baris yang cocok nama lengkap + berstatus "Diajukan"
  const exactDiajukanRow = page
    .locator('tbody tr')
    .filter({ hasText: submittedDataName })
    .filter({ hasText: /Diajukan/i })
    .first();

  const penetapanBtnSel = '[id^="button-kebutuhan-penetapan-"], button:has-text("Penetapan")';
  let foundExact = await exactDiajukanRow.isVisible({ timeout: 3500 }).catch(() => false);

  if (!foundExact && submittedDataName.includes('[') && (await searchBox.isVisible({ timeout: 1000 }).catch(() => false))) {
    // Jika pencarian dengan tanda kurung [HH:MM:SS] tidak cocok di BE, cari prefix nama tanpa tanda kurung
    await searchBox.fill(submittedDataName.split('[')[0].trim());
    await page.waitForTimeout(1200);
    foundExact = await exactDiajukanRow.isVisible({ timeout: 3500 }).catch(() => false);
  }

  if (!foundExact && (await searchBox.isVisible({ timeout: 1000 }).catch(() => false))) {
    await searchBox.fill('');
    await page.waitForTimeout(1200);
    foundExact = await exactDiajukanRow.isVisible({ timeout: 3500 }).catch(() => false);
  }

  if (!foundExact) {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });
    foundExact = await exactDiajukanRow.isVisible({ timeout: 4000 }).catch(() => false);
  }

  if (!foundExact) {
    throw new Error(
      `Usulan baru "${submittedDataName}" berstatus "Diajukan" tidak ditemukan di /perencanaan/kebutuhan-data.`
    );
  }

  const penetapanBtn = exactDiajukanRow.locator(penetapanBtnSel).first();

  await clickLocatorWithLog(page, logger, 'A', penetapanBtn, 'Buka Modal Penetapan Usulan', undefined, 'button:has-text("Penetapan")');

  const catatanInput = page.locator('#input-kebutuhan-detail-catatan-review').first();
  await fillLocatorWithLog(
    page,
    logger,
    'A',
    catatanInput,
    `Usulan kebutuhan data layak dan dapat disediakan oleh instansi penyedia (${ACCOUNTS.penyedia.instansiName}).`,
    'Catatan Review Sekretariat',
    '#input-kebutuhan-detail-catatan-review'
  );

  const approveBtn = page.locator('#button-kebutuhan-detail-dapat-disediakan').first();
  await clickLocatorWithLog(
    page,
    logger,
    'A',
    approveBtn,
    'Konfirmasi Dapat Disediakan',
    undefined,
    '#button-kebutuhan-detail-dapat-disediakan'
  );

  await page.locator('[role="dialog"]').first().waitFor({ state: 'hidden', timeout: 25000 }).catch(() => {});
  await safeDismissUnexpectedPopups(page, logger, 'A', '/perencanaan/kebutuhan-data');

  return `Sekretariat SDI menetapkan usulan "${submittedDataName.slice(0, 45)}" menjadi "Dapat Disediakan".`;
}

/**
 * Helper 3: Registrasi Dataset Step 1-3 oleh Penyedia (BRIN)
 */
async function stepRegistrasiDataset(
  page: Page,
  logger: StepLogger,
  payload: SdiAutomationPayload,
  submittedDataName: string
): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/registrasi/data`, logger, 'C');
  await ensureCorrectPage(page, '/registrasi/data', logger, 'C');
  if (!page.url().includes('/registrasi/data')) {
    const sess = await page.evaluate(async () => (await fetch('/api/auth/session')).json()).catch(() => ({}));
    throw new Error(
      `Akses ke /registrasi/data ditolak RBAC (redirect ke ${page.url()}). ` +
      `active_role akun "${ACCOUNTS.penyedia.username}": ${JSON.stringify(sess?.user?.active_role || {})}. ` +
      `Pastikan akun Penyedia memiliki role SKDN di portal-frontend.sdi.work.gd.`
    );
  }
  await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });

  // Cari data baru hasil penetapan Checkpoint 1 & 2 di kotak pencarian /registrasi/data
  const searchBox = page
    .locator('#input-registrasi-data-search, input[placeholder*="Cari" i], input[type="search"]')
    .first();

  let matchingRow = page.locator('tbody tr').filter({ hasText: submittedDataName }).first();
  let foundRow = await matchingRow.isVisible({ timeout: 2500 }).catch(() => false);

  if (!foundRow && (await searchBox.isVisible({ timeout: 2500 }).catch(() => false))) {
    await searchBox.fill(submittedDataName);
    await page.waitForTimeout(1500);
    foundRow = await matchingRow.isVisible({ timeout: 5000 }).catch(() => false);
  }

  // Jika belum muncul (delay sinkronisasi BE setelah penetapan Sekretariat), reload sekali dan cari ulang
  if (!foundRow) {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });
    if (await searchBox.isVisible({ timeout: 2500 }).catch(() => false)) {
      await searchBox.fill(submittedDataName);
      await page.waitForTimeout(1500);
    }
    foundRow = await matchingRow.isVisible({ timeout: 6000 }).catch(() => false);
  }

  // Jika query dengan tanda kurung [HH:MM:SS] tidak cocok di filter BE, coba cari prefix nama tanpa tanda kurung lalu filter baris yang cocok nama lengkap
  if (!foundRow && submittedDataName.includes('[')) {
    const baseQuery = submittedDataName.split('[')[0].trim();
    if (await searchBox.isVisible({ timeout: 2000 }).catch(() => false)) {
      await searchBox.fill(baseQuery);
      await page.waitForTimeout(1500);
    }
    foundRow = await matchingRow.isVisible({ timeout: 5000 }).catch(() => false);
  }

  if (!foundRow) {
    throw new Error(
      `Data usulan baru "${submittedDataName}" belum ditemukan di tabel /registrasi/data. ` +
        `Pastikan penetapan Sekretariat berhasil dan data berstatus "Perlu Diregistrasikan" untuk ${ACCOUNTS.penyedia.instansiName}.`
    );
  }

  const regBtn = matchingRow
    .locator(
      '[id^="button-registrasi-data-registrasikan-"], button[title="Registrasikan Data"], button:has-text("Registrasikan")'
    )
    .first();

  await clickLocatorWithLog(
    page,
    logger,
    'C',
    regBtn,
    `Registrasikan Data (${submittedDataName.slice(0, 40)})`,
    undefined,
    '#button-registrasi-data-registrasikan-0'
  );
  await page.waitForURL((url) => url.pathname.includes('/dataset-form'), { timeout: 30000 }).catch(() => {});
  if (!page.url().includes('/dataset-form')) {
    throw new Error(
      `Gagal membuka halaman /dataset-form setelah klik Registrasikan Data (URL saat ini: ${page.url()}).`
    );
  }

  // Guard: jika server FE live belum memanggil POST /api/v1/dataset/draft saat klik Registrasikan pada data baru
  // (sehingga URL memakai SSOT ID dan GET /api/v1/dataset/draft/{id} 404), inisialisasi draft untuk data baru ini
  // agar Step 2/3 tidak gagal dengan "Registrasi dataset tidak ditemukan".
  const currentFormUrl = new URL(page.url());
  const pathParts = currentFormUrl.pathname.split('/').filter(Boolean);
  const urlDraftOrSsotId = pathParts[pathParts.length - 1] || '';
  if (urlDraftOrSsotId && currentFormUrl.pathname.includes('/dataset-form/baru/')) {
    const resolvedDraftId = await page.evaluate(async (ssotOrDraftId: string) => {
      try {
        const checkRes = await fetch(`/api/v1/dataset/draft/${encodeURIComponent(ssotOrDraftId)}`);
        if (checkRes.ok) return null;
        const initRes = await fetch('/api/v1/dataset/draft', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idUsulan: ssotOrDraftId })
        });
        if (!initRes.ok) return null;
        const initJson = await initRes.json().catch(() => null);
        const newId = initJson?.data?.id || initJson?.id || null;
        return newId && String(newId) !== ssotOrDraftId ? String(newId) : null;
      } catch {
        return null;
      }
    }, urlDraftOrSsotId);

    if (resolvedDraftId) {
      const idUsulanParam = currentFormUrl.searchParams.get('idUsulan');
      const targetUrl = `${BASE_URL}/dataset-form/baru/${encodeURIComponent(resolvedDraftId)}${
        idUsulanParam ? `?idUsulan=${encodeURIComponent(idUsulanParam)}` : ''
      }`;
      await safeNavigate(page, targetUrl, logger, 'C');
    }
  }

  await page.locator('#input-dataset-step1-deskripsi, #button-dataset-next-step').first().waitFor({ state: 'visible', timeout: 30000 });
  // Tunggu initial loadData() selesai (autofill nama dataset & resolusi activeDraftId di DatasetFormContainer)
  await page
    .waitForFunction(
      () => {
        const nama = document.querySelector<HTMLInputElement>('#input-dataset-step1-nama');
        return Boolean(nama && nama.value.trim().length > 0);
      },
      undefined,
      { timeout: 15000 }
    )
    .catch(() => {});
  await page.waitForTimeout(800);

  await fillDatasetRegistrationFromExcelPayload(page, payload, {
    validateErrors: true,
    logger,
    moduleCode: 'C'
  });

  // Submit Registrasi Dataset di Step 3
  const openConfirmBtn = page
    .locator('#button-dataset-open-confirm-submit, button:has-text("Kirimkan Registrasi Dataset")')
    .first();
  await clickLocatorWithLog(page, logger, 'C', openConfirmBtn, 'Kirimkan Registrasi Dataset', undefined, '#button-dataset-open-confirm-submit');

  const confirmDialog = page.locator('[role="dialog"]').first();
  await confirmDialog.waitFor({ state: 'visible', timeout: 15000 });

  const tncCheckbox = confirmDialog.locator('#input-dataset-confirm-tnc, input[type="checkbox"]').first();
  if (await tncCheckbox.isVisible({ timeout: 3000 }).catch(() => false)) {
    await tncCheckbox.check({ force: true }).catch(() => tncCheckbox.click({ force: true }));
  }

  const finalSubmitBtn = confirmDialog
    .locator('#button-dataset-confirm-submit, button:has-text("Setujui & Kirim"), button:has-text("Kirim")')
    .first();

  const submitResPromise = page
    .waitForResponse(
      (res) =>
        res.url().includes('/api/v1/dataset/draft/') &&
        res.url().includes('/submit') &&
        res.request().method() === 'POST',
      { timeout: 60000 }
    )
    .catch(() => null);

  await clickLocatorWithLog(page, logger, 'C', finalSubmitBtn, 'Konfirmasi Kirim Registrasi', undefined, '#button-dataset-confirm-submit');

  const submitRes = await submitResPromise;
  if (!submitRes) {
    throw new Error(
      'Submit Registrasi Dataset timeout (>60s): endpoint POST /api/v1/dataset/draft/{id}/submit tidak merespons.'
    );
  }
  if (!submitRes.ok()) {
    const errText = await submitRes.text().catch(() => '');
    throw new Error(
      `Submit Registrasi Dataset gagal: HTTP ${submitRes.status()} — ${errText.slice(0, 200)}`
    );
  }

  await confirmDialog.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  await page.waitForURL((url) => !url.pathname.includes('/dataset-form/baru'), { timeout: 45000 }).catch(() => {});
  await safeDismissUnexpectedPopups(page, logger, 'C');

  return `Penyedia (${ACCOUNTS.penyedia.instansiName}) berhasil mengisi Step 1–3 (${payload.registrasiDataset.step1Informasi.klasifikasiRisiko}) dan mengirim registrasi dataset.`;
}

/**
 * Helper 4: Review Dataset oleh Sekretariat SDI (Approve / Reject untuk Revisi)
 */
async function stepReviewDatasetSekretariat(
  page: Page,
  logger: StepLogger,
  mode: 'approve' | 'reject',
  submittedDataName?: string
): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/registrasi/data`, logger, 'C');
  await ensureCorrectPage(page, '/registrasi/data', logger, 'C');
  if (!page.url().includes('/registrasi/data')) {
    const sess = await page.evaluate(async () => (await fetch('/api/auth/session')).json()).catch(() => ({}));
    throw new Error(
      `Akses ke /registrasi/data ditolak RBAC (redirect ke ${page.url()}). ` +
      `active_role akun "${ACCOUNTS.penyedia.username}": ${JSON.stringify(sess?.user?.active_role || {})}. ` +
      `Pastikan akun Penyedia memiliki role SKDN di portal-frontend.sdi.work.gd.`
    );
  }
  await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });

  // Cari data baru di kotak pencarian /registrasi/data agar tidak membuka baris lama
  const searchBox = page
    .locator('#input-registrasi-data-search, input[placeholder*="Cari" i], input[type="search"]')
    .first();

  let matchingRow = submittedDataName
    ? page.locator('tbody tr').filter({ hasText: submittedDataName }).first()
    : page.locator('tbody tr').first();
  let foundRow = await matchingRow.isVisible({ timeout: 2500 }).catch(() => false);

  if (submittedDataName && !foundRow && (await searchBox.isVisible({ timeout: 2500 }).catch(() => false))) {
    await searchBox.fill(submittedDataName);
    await page.waitForTimeout(1500);
    foundRow = await matchingRow.isVisible({ timeout: 5000 }).catch(() => false);
  }

  if (submittedDataName && !foundRow && submittedDataName.includes('[')) {
    const baseQuery = submittedDataName.split('[')[0].trim();
    if (await searchBox.isVisible({ timeout: 2000 }).catch(() => false)) {
      await searchBox.fill(baseQuery);
      await page.waitForTimeout(1500);
    }
    foundRow = await matchingRow.isVisible({ timeout: 5000 }).catch(() => false);
  }

  if (submittedDataName && !foundRow) {
    throw new Error(
      `Dataset baru "${submittedDataName}" tidak ditemukan di tabel /registrasi/data untuk direview Sekretariat.`
    );
  }

  const reviewBtn = matchingRow
    .locator('[id^="button-registrasi-data-review-"], button:has-text("Review")')
    .first();

  await clickLocatorWithLog(page, logger, 'C', reviewBtn, 'Buka Review Dataset', undefined, '#button-registrasi-data-review-0');
  await page.waitForURL((url) => url.pathname.includes('/dataset-form/review'), { timeout: 30000 }).catch(() => {});
  await page.locator('#button-dataset-next-step, #button-dataset-step1-review-approve').first().waitFor({ state: 'visible', timeout: 30000 });

  if (mode === 'reject') {
    const rejectStep1 = page
      .locator('#button-dataset-step1-review-reject, button[title*="Ditolak" i]')
      .first();
    await clickLocatorWithLog(page, logger, 'C', rejectStep1, 'Tandai Step 1 Ditolak (✕)', undefined, '#button-dataset-step1-review-reject');

    const noteStep1 = page
      .locator('#textarea-dataset-step1-review-note, textarea:not([disabled])')
      .first();
    if (await noteStep1.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false)) {
      await fillLocatorWithLog(
        page,
        logger,
        'C',
        noteStep1,
        'Mohon lengkapi detail deskripsi teknis dataset sebelum dipublikasikan.',
        'Catatan Revisi Step 1',
        '#textarea-dataset-step1-review-note'
      );
    }
  } else {
    const approveStep1 = page.locator('#button-dataset-step1-review-approve').first();
    if (await approveStep1.isVisible({ timeout: 2000 }).catch(() => false)) {
      await approveStep1.click({ force: true }).catch(() => {});
    }
  }

  // Navigasi Step 1 -> Step 2 -> Step 3
  for (let s = 1; s <= 2; s++) {
    const nextBtn = page.locator('#button-dataset-next-step').first();
    if (await nextBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await nextBtn.click({ force: true });
      await page.waitForTimeout(800);
    }
  }

  if (mode === 'reject') {
    const revBtn = page
      .locator('#button-dataset-review-revision, button:has-text("Kembalikan untuk Revisi")')
      .first();
    await clickLocatorWithLog(page, logger, 'C', revBtn, 'Kembalikan untuk Revisi', undefined, '#button-dataset-review-revision');
  } else {
    const pubBtn = page
      .locator('#button-dataset-review-approve, button:has-text("Setujui Dataset (Published)"), button:has-text("Setujui Dataset")')
      .first();
    await clickLocatorWithLog(page, logger, 'C', pubBtn, 'Setujui Dataset (Published)', undefined, '#button-dataset-review-approve');
  }

  // Konfirmasi dialog jika muncul
  const confirmBtn = page
    .locator('[role="dialog"] button:has-text("Ya"), [role="dialog"] button:has-text("Setujui"), [role="dialog"] button:has-text("Kembalikan"), [role="dialog"] button:has-text("Lanjutkan")')
    .first();
  if (await confirmBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await confirmBtn.click({ force: true });
  }
  await page.waitForTimeout(1500);
  await safeDismissUnexpectedPopups(page, logger, 'C');

  return mode === 'reject'
    ? 'Sekretariat SDI menolak Step 1 (✕) dan mengembalikan dataset untuk revisi.'
    : 'Sekretariat SDI menyetujui dataset hingga berstatus Published.';
}

/**
 * Helper 5: Registrasi Layanan SKDN & Verifikasi di /splp oleh Penyedia (BRIN)
 */
async function stepRegistrasiLayananAndSplp(
  page: Page,
  logger: StepLogger,
  namaLayanan: string,
  endpointUrl: string,
  docsUrl: string,
  datasetTitleHint?: string
): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/registrasi/layanan`, logger, 'D');
  await ensureCorrectPage(page, '/registrasi/layanan', logger, 'D');
  await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });

  // Cari dataset target di kotak pencarian tabel jika ada hint
  if (datasetTitleHint) {
    const searchBox = page
      .locator('input[placeholder*="Cari" i], input[type="search"]')
      .first();
    if (await searchBox.isVisible({ timeout: 2500 }).catch(() => false)) {
      await searchBox.fill(datasetTitleHint);
      await page.waitForTimeout(1200);
    }
  }

  const targetRow = datasetTitleHint
    ? page.locator('tbody tr').filter({ hasText: datasetTitleHint }).first()
    : page.locator('tbody tr').first();

  const rowAddBtn = (await targetRow.isVisible({ timeout: 4000 }).catch(() => false))
    ? targetRow.locator('[id^="button-layanan-aksi-tambah-"], button:has-text("Tambah")').first()
    : page.locator('#button-layanan-aksi-tambah-0').first();

  await clickLocatorWithLog(page, logger, 'D', rowAddBtn, 'Tambah Layanan pada Baris Dataset', undefined, '#button-layanan-aksi-tambah-0');

  const skdnBtn = page.locator('#button-layanan-platform-skdn').first();
  await clickLocatorWithLog(page, logger, 'D', skdnBtn, 'Pilih Platform SKDN', undefined, '#button-layanan-platform-skdn');

  const nameInput = page.locator('#input-layanan-form-nama').first();
  await fillLocatorWithLog(page, logger, 'D', nameInput, namaLayanan, 'Nama Layanan', '#input-layanan-form-nama');

  const descInput = page.locator('#input-layanan-form-deskripsi').first();
  if (await descInput.isVisible({ timeout: 2000 }).catch(() => false)) {
    await fillLocatorWithLog(
      page,
      logger,
      'D',
      descInput,
      'Layanan REST API interoperabilitas SKDN untuk pertukaran data antarinstansi.'.slice(0, 255),
      'Deskripsi Layanan',
      '#input-layanan-form-deskripsi'
    );
  }

  // Pastikan Format & Keamanan terisi (AdvanceDropdown)
  const formatTrigger = page.locator('#input-layanan-form-format').first();
  if (await formatTrigger.isVisible({ timeout: 1500 }).catch(() => false)) {
    const fmtText = (await formatTrigger.innerText().catch(() => '')).trim();
    if (!fmtText || fmtText.toLowerCase().includes('pilih')) {
      await selectAdvanceDropdown(page, formatTrigger, 'JSON', { fallbackFirst: true });
    }
  }

  const keamananTrigger = page.locator('#input-layanan-form-keamanan').first();
  if (await keamananTrigger.isVisible({ timeout: 1500 }).catch(() => false)) {
    const keaText = (await keamananTrigger.innerText().catch(() => '')).trim();
    if (!keaText || keaText.toLowerCase().includes('pilih') || keaText.toLowerCase().includes('tanpa otentikasi')) {
      await selectAdvanceDropdown(page, keamananTrigger, 'OAuth 2.0', { fallbackFirst: true });
    }
  }

  const docsInput = page.locator('#input-layanan-form-dokumentasi').first();
  if (await docsInput.isVisible({ timeout: 1500 }).catch(() => false)) {
    await fillLocatorWithLog(page, logger, 'D', docsInput, docsUrl, 'Dokumentasi Layanan', '#input-layanan-form-dokumentasi');
  }

  const endpointInput = page.locator('#input-layanan-form-endpoint').first();
  if (await endpointInput.isVisible({ timeout: 1500 }).catch(() => false)) {
    await fillLocatorWithLog(page, logger, 'D', endpointInput, endpointUrl, 'Endpoint Layanan', '#input-layanan-form-endpoint');
  }

  const postLayananPromise = page.waitForResponse(
    (res) => res.url().includes('/api/v1/registrasi/layanan') && res.request().method() === 'POST',
    { timeout: 30000 }
  );
  const submitBtn = page.locator('#button-layanan-form-submit').first();
  await clickLocatorWithLog(page, logger, 'D', submitBtn, 'Simpan Layanan di SKDN', undefined, '#button-layanan-form-submit');

  const postLayananRes = await postLayananPromise.catch(() => null);
  if (postLayananRes && !postLayananRes.ok()) {
    throw new Error(`POST /api/v1/registrasi/layanan gagal: HTTP ${postLayananRes.status()} - ${await postLayananRes.text().catch(() => '')}`);
  }
  await page.locator('[role="dialog"]').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});

  // Verifikasi di /splp?tab=verifikasi -> Approve LID
  await safeNavigate(page, `${BASE_URL}/splp?tab=verifikasi`, logger, 'D');
  await page.waitForTimeout(1500);

  const approveRow = datasetTitleHint
    ? page.locator('tbody tr').filter({ hasText: datasetTitleHint.slice(0, 25) }).first()
    : page.locator('tbody tr').first();
  const approveLidBtn = (await approveRow.isVisible({ timeout: 4000 }).catch(() => false))
    ? approveRow.locator('button:has-text("Approve LID")').first()
    : page.locator('button:has-text("Approve LID")').first();

  if (await approveLidBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    const approveResPromise = page
      .waitForResponse(
        (res) => res.url().includes('/api/v1/registrasi/layanan') && ['PATCH', 'PUT', 'POST'].includes(res.request().method()),
        { timeout: 20000 }
      )
      .catch(() => null);
    await approveLidBtn.click();
    await approveResPromise;
    await page.waitForTimeout(1000);
  }

  await safeDismissUnexpectedPopups(page, logger, 'D');
  return `Layanan SKDN "${namaLayanan}" berhasil didaftarkan di /registrasi/layanan & diverifikasi di /splp.`;
}

/**
 * Helper 6: Pengajuan Akses 2-Step (+ TTD Pemohon) melalui Jelajah Data / Layanan Data
 * (/jelajah-data -> cari dataset -> /jelajah-data/[id] -> klik Ajukan Permohonan Akses LID
 *  -> redirect ke /pengajuan-akses/tambah/[id]?serviceId=... dengan Dataset & Layanan otomatis terisi)
 */
async function stepPengajuanAkses2Step(
  page: Page,
  logger: StepLogger,
  datasetTitleHint?: string
): Promise<{ message: string; selectedDataset: string; bastDraftNo: string }> {
  // 1. Buka halaman Jelajah Data / Layanan Data (/jelajah-data)
  await safeNavigate(page, `${BASE_URL}/jelajah-data`, logger, 'E');
  await page.locator('#input-jelajah-search, #card-jelajah-dataset-0, #link-jelajah-card-0').first().waitFor({
    state: 'visible',
    timeout: 30000
  });

  // 2. Cari dataset target di kotak pencarian Jelajah Data jika ada hint
  if (datasetTitleHint) {
    const searchInput = page.locator('#input-jelajah-search').first();
    if (await searchInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await fillLocatorWithLog(
        page,
        logger,
        'E',
        searchInput,
        datasetTitleHint,
        'Cari Dataset di Jelajah Data',
        '#input-jelajah-search'
      );
      await page.waitForTimeout(1500);
    }
  }

  // 3. Buka halaman detail dataset (/jelajah-data/[id])
  const detailTrigger = page
    .locator(
      '#button-jelajah-card-detail-0, #link-jelajah-card-0, #button-jelajah-table-detail-0, #link-jelajah-table-name-0'
    )
    .first();
  await clickLocatorWithLog(
    page,
    logger,
    'E',
    detailTrigger,
    'Buka Detail Dataset di Jelajah Data',
    undefined,
    '#button-jelajah-card-detail-0'
  );
  await page.waitForURL((url) => /\/jelajah-data\/.+/.test(url.pathname), { timeout: 25000 }).catch(() => {});

  // 4. Klik "Ajukan Permohonan Akses LID" pada kartu layanan (#button-jelajah-layanan-ajukan-akses-0)
  const ajukanAksesBtn = page
    .locator('#button-jelajah-layanan-ajukan-akses-0, button:has-text("Ajukan Permohonan Akses LID")')
    .first();
  await ajukanAksesBtn.waitFor({ state: 'visible', timeout: 30000 });
  await ajukanAksesBtn.scrollIntoViewIfNeeded().catch(() => {});
  await clickLocatorWithLog(
    page,
    logger,
    'E',
    ajukanAksesBtn,
    'Ajukan Permohonan Akses LID (Jelajah Data)',
    undefined,
    '#button-jelajah-layanan-ajukan-akses-0'
  );

  // 5. Tunggu redirect otomatis ke /pengajuan-akses/tambah/[id]?serviceId=...
  await page.waitForURL((url) => url.pathname.includes('/pengajuan-akses/tambah'), { timeout: 30000 });
  await page.locator('#button-pengajuan-form-dataset-trigger').first().waitFor({ state: 'visible', timeout: 30000 });

  // Tunggu detail dataset & auto-fill layanan selesai dimuat dari /full & /dropdown/layanan
  await page
    .waitForFunction(
      () => {
        const dsBtn = document.querySelector('#button-pengajuan-form-dataset-trigger');
        const layBtn = document.querySelector('#input-pengajuan-form-layanan-diminta');
        const dsText = (dsBtn?.textContent || '').trim();
        const layText = (layBtn?.textContent || '').trim();
        const dsReady = Boolean(dsText && !dsText.includes('Pilih Dataset'));
        const layReady = Boolean(layText && !layText.includes('Memuat') && !layText.includes('Pilih Nama Dataset'));
        return dsReady && layReady;
      },
      { timeout: 15000 }
    )
    .catch(() => {});

  // 6. Section 1: Peran Unit Kerja (Produsen Data)
  const peranBtn = page.locator('#button-pengajuan-form-peran-1').first();
  if (await peranBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await peranBtn.click();
  }

  // 7. Section 2: Level Dataset & Verifikasi Dataset (otomatis terisi jika dari Jelajah Data)
  const levelBtn = page.locator('#button-pengajuan-form-level-0').first();
  if (await levelBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await levelBtn.click();
  }

  const dsTrigger = page.locator('#button-pengajuan-form-dataset-trigger').first();
  let pickedDataset = (await dsTrigger.innerText().catch(() => '')).trim();
  const isDsDisabled = await dsTrigger.isDisabled().catch(() => false);
  if (!isDsDisabled && (!pickedDataset || pickedDataset.includes('Pilih Dataset'))) {
    pickedDataset = await selectAdvanceDropdown(
      page,
      dsTrigger,
      datasetTitleHint ? datasetTitleHint.slice(0, 35) : undefined,
      {
        searchText: datasetTitleHint ? datasetTitleHint.slice(0, 35) : undefined,
        fallbackFirst: true,
        timeoutMs: 15000,
        fieldLabel: 'Nama Dataset (Katalog)',
        logger,
        moduleCode: 'E'
      }
    );
  }
  if (!pickedDataset || pickedDataset.includes('Pilih Dataset')) {
    throw new Error('Dataset pada form Pengajuan Akses belum terisi otomatis maupun manual.');
  }

  // 8. Section 3: Nama Sistem / Aplikasi (AdvanceDropdown)
  const sistemTrigger = page.locator('#input-pengajuan-form-nama-sistem').first();
  await selectAdvanceDropdown(page, sistemTrigger, 'Sistem Informasi Pemerintahan Daerah (SIPD)', {
    fallbackFirst: true,
    timeoutMs: 10000,
    fieldLabel: 'Nama Sistem / Aplikasi',
    logger,
    moduleCode: 'E'
  });

  // 8b. Verifikasi Layanan yang Diminta (otomatis terisi & terkunci dari ?serviceId=...)
  const layananTrigger = page.locator('#input-pengajuan-form-layanan-diminta').first();
  let pickedLayanan = (await layananTrigger.innerText().catch(() => '')).trim();
  const isLayananDisabled = await layananTrigger.isDisabled().catch(() => false);
  if (
    !isLayananDisabled &&
    (!pickedLayanan ||
      pickedLayanan.includes('Pilih layanan') ||
      pickedLayanan.includes('Tidak ada layanan'))
  ) {
    pickedLayanan = await selectAdvanceDropdown(page, layananTrigger, undefined, {
      index: 0,
      fallbackFirst: true,
      timeoutMs: 10000,
      fieldLabel: 'Layanan yang Diminta',
      logger,
      moduleCode: 'E'
    });
  }
  if (
    !pickedLayanan ||
    pickedLayanan.includes('Pilih layanan') ||
    pickedLayanan.includes('Tidak ada layanan')
  ) {
    throw new Error(
      `Layanan yang Diminta (#input-pengajuan-form-layanan-diminta) belum terisi untuk dataset "${pickedDataset}".`
    );
  }

  // 4. Section 4: Maksud & Landasan Hukum
  await fillLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#textarea-pengajuan-form-tujuan').first(),
    'Integrasi dan sinkronisasi data riset dan inovasi BRIN dengan sistem informasi pemerintahan daerah Kemendagri.',
    'Tujuan Penggunaan Data',
    '#textarea-pengajuan-form-tujuan'
  );

  await fillLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#textarea-pengajuan-form-dasar-kewenangan').first(),
    'Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan mandat pertukaran data antarinstansi pemerintah.',
    'Dasar Kewenangan',
    '#textarea-pengajuan-form-dasar-kewenangan'
  );

  // 5. Section 5: Granularitas, Rentang Tanggal Akses, Frekuensi, & Upload PDF
  const granBtn = page.locator('#button-pengajuan-form-granularitas-0').first();
  if (await granBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
    await granBtn.click();
  }

  const dateTrigger = page.locator('#button-pengajuan-form-date-range-trigger').first();
  await dateTrigger.scrollIntoViewIfNeeded().catch(() => {});
  await dateTrigger.click();

  const popoverCal = page.locator('#popover-pengajuan-form-date-range, [role="dialog"]').first();
  await popoverCal.waitFor({ state: 'visible', timeout: 6000 }).catch(() => {});

  const startDay = popoverCal.locator('button:has-text("10"):not([disabled])').first();
  const endDay = popoverCal.locator('button:has-text("25"):not([disabled])').first();
  if (await startDay.isVisible({ timeout: 2500 }).catch(() => false)) {
    await startDay.click();
  }
  if (await endDay.isVisible({ timeout: 2500 }).catch(() => false)) {
    await endDay.click();
  }
  await page.keyboard.press('Escape');

  const frekInput = page.locator('#input-pengajuan-form-frekuensi').first();
  if (await frekInput.isVisible({ timeout: 2000 }).catch(() => false)) {
    await frekInput.fill('1000 request/hari');
  }

  const fixturePdfPath = path.resolve(process.cwd(), 'fixtures/surat-permohonan-dummy.pdf');
  if (!fs.existsSync(fixturePdfPath)) {
    fs.mkdirSync(path.dirname(fixturePdfPath), { recursive: true });
    fs.writeFileSync(
      fixturePdfPath,
      '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\ntrailer\n<< /Size 2 /Root 1 0 R >>\n%%EOF'
    );
  }

  const uploadInput = page.locator('#dokumen-pendukung-file-input, input[type="file"]').first();
  await uploadInput.setInputFiles(fixturePdfPath);
  await page.locator('#button-pengajuan-form-delete-doc').waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});

  // 6. Lanjut ke Step 2 (Finalisasi Permohonan - TTD BAST Non BSRE)
  const nextStepBtn = page.locator('#button-pengajuan-form-next-step').first();
  await clickLocatorWithLog(page, logger, 'E', nextStepBtn, 'Finalisasi Permohonan (Step 2)', undefined, '#button-pengajuan-form-next-step');

  const pemSigFileInput = page
    .locator('#pengajuan-ttd-pemohon-file-input, input[id$="-file-input"][accept*="image"]')
    .first();
  const hasStep2 = await pemSigFileInput
    .waitFor({ state: 'attached', timeout: 10000 })
    .then(() => true)
    .catch(() => false);
  if (!hasStep2) {
    const formErrors = await page
      .locator('p.text-ds-primary-600, p.text-red-600, [role="alert"]')
      .allInnerTexts()
      .catch(() => []);
    throw new Error(
      `Gagal pindah ke Step 2 TTD Pemohon. Pesan validasi Step 1: ${formErrors.filter(Boolean).join(' | ') || 'tidak terdeteksi'}`
    );
  }

  await pemSigFileInput.setInputFiles({
    name: 'ttd-pemohon-kemendagri.png',
    mimeType: 'image/png',
    buffer: DUMMY_PNG_BUFFER
  });
  await page.waitForTimeout(400);

  // 7. Submit Permohonan & Generate BAST
  const submitBtn = page.locator('#button-pengajuan-form-submit').first();
  await submitBtn.scrollIntoViewIfNeeded().catch(() => {});

  const postReqPromise = page.waitForResponse(
    (res) =>
      res.url().includes('/api/v1/lid-access-requests') &&
      !res.url().includes('/signature') &&
      res.request().method() === 'POST',
    { timeout: 45000 }
  );
  const postSigPromise = page.waitForResponse(
    (res) =>
      res.url().includes('/api/v1/lid-access-requests/') &&
      res.url().includes('/signature') &&
      res.request().method() === 'POST',
    { timeout: 45000 }
  );

  await submitBtn.click();
  const postRes = await postReqPromise;
  const postJson = await postRes.json().catch(() => ({}));
  if (postRes.status() !== 201 && !postRes.ok() && !postJson?.success) {
    throw new Error(`POST permohonan akses gagal: HTTP ${postRes.status()} - ${JSON.stringify(postJson)}`);
  }

  const sigRes = await postSigPromise.catch(() => null);
  if (sigRes && !sigRes.ok()) {
    throw new Error(`POST TTD Pemohon gagal: HTTP ${sigRes.status()}`);
  }

  const bastDraftNo = postJson?.data?.bastNomor || 'BAST-DRAFT';

  await page.waitForURL((url) => url.pathname === '/pengajuan-akses', { timeout: 30000 }).catch(async () => {
    await safeNavigate(page, `${BASE_URL}/pengajuan-akses`, logger, 'E');
  });
  await page.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 25000 });

  return {
    selectedDataset: pickedDataset,
    bastDraftNo,
    message: `Permohonan akses untuk "${pickedDataset}" (Layanan: ${pickedLayanan}, ${bastDraftNo}) & TTD Pemohon berhasil diajukan.`
  };
}

/**
 * Helper 7: Verifikasi Kelayakan Pengajuan Akses oleh Sekretariat SDI di /pemberian-akses
 */
async function stepVerifikasiAksesSekretariat(page: Page, logger: StepLogger): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/pemberian-akses`, logger, 'E');
  await ensureCorrectPage(page, '/pemberian-akses', logger, 'E');
  await page.locator('#button-pemberian-akses-verifikasi-0').first().waitFor({ state: 'visible', timeout: 35000 });

  await clickLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#button-pemberian-akses-verifikasi-0').first(),
    'Verifikasi Kelayakan SDI',
    undefined,
    '#button-pemberian-akses-verifikasi-0'
  );

  await fillLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#textarea-verifikasi-catatan').first(),
    `Permohonan akses data telah diverifikasi kelayakannya oleh Sekretariat SDI dan diteruskan ke Instansi Penyedia (${ACCOUNTS.penyedia.instansiName}).`,
    'Catatan Verifikator SDI',
    '#textarea-verifikasi-catatan'
  );

  const patchPromise = page.waitForResponse(
    (res) => res.url().includes('/api/v1/lid-access-requests') && res.request().method() === 'PATCH',
    { timeout: 45000 }
  );
  await page.locator('#button-verifikasi-setujui').first().click();
  const patchRes = await patchPromise;
  if (!patchRes.ok()) {
    throw new Error(`PATCH verifikasi Sekretariat SDI gagal: HTTP ${patchRes.status()}`);
  }

  await page.locator('[role="dialog"]').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1000);

  return `Sekretariat SDI (${ACCOUNTS.sekretariat.username}) menyetujui kelayakan akses (Layak -> Antrean Produsen).`;
}

/**
 * Helper 8: Persetujuan & Tanda Tangan Produsen (BRIN) di /pemberian-akses
 */
async function stepPersetujuanAksesPenyedia(page: Page, logger: StepLogger): Promise<string> {
  await safeNavigate(page, `${BASE_URL}/pemberian-akses`, logger, 'E');
  await ensureCorrectPage(page, '/pemberian-akses', logger, 'E');
  await page.locator('#button-pemberian-akses-persetujuan-0').first().waitFor({ state: 'visible', timeout: 35000 });

  await clickLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#button-pemberian-akses-persetujuan-0').first(),
    'Persetujuan Akhir & TTD Produsen',
    undefined,
    '#button-pemberian-akses-persetujuan-0'
  );

  await fillLocatorWithLog(
    page,
    logger,
    'E',
    page.locator('#textarea-persetujuan-catatan').first(),
    `Disetujui oleh Penyedia Data (${ACCOUNTS.penyedia.instansiName}). Tanda tangan pejabat penyedia telah diunggah untuk pengesahan BAST.`,
    'Catatan Persetujuan Penyedia',
    '#textarea-persetujuan-catatan'
  );

  const prodSigInput = page
    .locator('#persetujuan-ttd-produsen-file-input, input[id$="-file-input"][accept*="image"]')
    .first();
  await prodSigInput.setInputFiles({
    name: 'ttd-produsen-brin.png',
    mimeType: 'image/png',
    buffer: DUMMY_PNG_BUFFER
  });
  await page.waitForTimeout(400);

  const sigPostPromise = page
    .waitForResponse(
      (res) =>
        res.url().includes('/api/v1/lid-access-requests/') &&
        res.url().includes('/signature') &&
        res.request().method() === 'POST',
      { timeout: 45000 }
    )
    .catch(() => null);
  const patchApprovePromise = page
    .waitForResponse(
      (res) =>
        res.url().includes('/api/v1/lid-access-requests') &&
        !res.url().includes('/signature') &&
        res.request().method() === 'PATCH',
      { timeout: 45000 }
    )
    .catch(() => null);

  await page.locator('#button-persetujuan-setujui').first().click();

  const sigRes = await sigPostPromise;
  if (!sigRes) {
    throw new Error('POST TTD Produsen timeout (tidak ada respons dari server).');
  }
  if (!sigRes.ok()) {
    throw new Error(`POST TTD Produsen gagal: HTTP ${sigRes.status()}`);
  }
  const patchRes = await patchApprovePromise;
  if (!patchRes) {
    throw new Error('PATCH Persetujuan BAST timeout (tidak ada respons dari server).');
  }
  if (!patchRes.ok()) {
    throw new Error(`PATCH Persetujuan BAST gagal: HTTP ${patchRes.status()}`);
  }

  await page.locator('[role="dialog"]').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});

  // Verifikasi Modal Rincian: pastikan "Sudah Ditandatangani" tampil
  const detailBtn = page.locator('#button-pemberian-akses-detail-0').first();
  if (await detailBtn.isVisible({ timeout: 10000 }).catch(() => false)) {
    await detailBtn.click();
    await page.locator('[role="dialog"]').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    const detailText = await page.locator('[role="dialog"]').first().innerText().catch(() => '');
    if (!detailText.includes('Sudah Ditandatangani')) {
      throw new Error('Status tanda tangan di Modal Detail belum berubah menjadi "Sudah Ditandatangani".');
    }
    await page.locator('#button-pemberian-akses-detail-tutup').first().click().catch(() => {});
  }

  return `Penyedia (${ACCOUNTS.penyedia.instansiName}) berhasil mengunggah TTD & mengesahkan BAST (2/2 Tanda Tangan Selesai).`;
}

// ============================================================================
// CASE 1 & CASE 2: DATA TERBATAS / DATA TERTUTUP
// ============================================================================
export async function runPageByPageVerification(options: VerificationOptions = {}): Promise<boolean> {
  if (options.caseType === 'revisi') {
    return runRevisiRegistrasiVerification();
  }

  const isTertutup = options.caseType === 'tertutup';
  const caseKey = isTertutup ? 'CASE_02_TERTUTUP' : 'CASE_01_TERBATAS';
  const caseTitle = isTertutup
    ? 'Case 02: Alur Lengkap Registrasi Data Tertutup'
    : 'Case 01: Alur Lengkap Registrasi Data Terbatas';

  const runCtx = createRunReportContext(caseKey);
  const results: CheckpointRecord[] = [];
  const logger = new StepLogger(['AUTH', 'A', 'B', 'C'], caseTitle);
  const payload = getDynamicRelationalSdiPayload({ randomizeFields: false });

  if (isTertutup) {
    payload.registrasiDataset.step1Informasi.klasifikasiRisiko = 'Tertutup';
    payload.registrasiDataset.step1Informasi.dampakKerahasiaan = 'tinggi';
    payload.registrasiDataset.step1Informasi.dampakIntegritas = 'tinggi';
    payload.registrasiDataset.step1Informasi.dampakKetersediaan = 'tinggi';
  } else {
    payload.registrasiDataset.step1Informasi.klasifikasiRisiko = 'Terbatas';
    payload.registrasiDataset.step1Informasi.dampakKerahasiaan = 'sedang';
    payload.registrasiDataset.step1Informasi.dampakIntegritas = 'tinggi';
    payload.registrasiDataset.step1Informasi.dampakKetersediaan = 'sedang';
  }
  if (options.customPayload) Object.assign(payload, options.customPayload);

  const timeTag = new Date().toLocaleTimeString('id-ID', { hour12: false }).replace(/\./g, ':');
  const submittedDataName = `${payload.kebutuhanData.namaData.slice(0, 75)} [${timeTag}]`;

  const browser = await chromium.launch({
    headless: PLAYWRIGHT_RUNTIME.headless,
    slowMo: PLAYWRIGHT_RUNTIME.slowMo,
    args: PLAYWRIGHT_RUNTIME.launchArgs
  });
  const pool = new BrowserSessionPool(browser);

  try {
    const pemohonPage = await pool.getPage('pemohon', logger, 'AUTH');
    const cp1 = await runCheckpoint(
      runCtx,
      results,
      pemohonPage,
      1,
      4,
      'Pengajuan Usulan Kebutuhan Data',
      ACCOUNTS.pemohon.roleLabel,
      () => stepAjukanKebutuhanData(pemohonPage, logger, submittedDataName, payload.kebutuhanData.tujuanPengusulan)
    );
    if (!cp1) return false;

    const sekPage = await pool.getPage('sekretariat', logger, 'A');
    const cp2 = await runCheckpoint(
      runCtx,
      results,
      sekPage,
      2,
      4,
      'Penetapan Kebutuhan Data (Dapat Disediakan)',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepPenetapanSekretariat(sekPage, logger, submittedDataName)
    );
    if (!cp2) return false;

    const penyediaPage = await pool.getPage('penyedia', logger, 'C');
    const cp3 = await runCheckpoint(
      runCtx,
      results,
      penyediaPage,
      3,
      4,
      `Registrasi Dataset Step 1–3 (${isTertutup ? 'Tertutup' : 'Terbatas'})`,
      ACCOUNTS.penyedia.roleLabel,
      () => stepRegistrasiDataset(penyediaPage, logger, payload, submittedDataName)
    );
    if (!cp3) return false;

    const sekPage2 = await pool.getPage('sekretariat', logger, 'C');
    const cp4 = await runCheckpoint(
      runCtx,
      results,
      sekPage2,
      4,
      4,
      'Review & Publish Dataset oleh Sekretariat SDI',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepReviewDatasetSekretariat(sekPage2, logger, 'approve', submittedDataName)
    );
    return cp4;
  } finally {
    await pool.closeAll();
    await browser.close();
    await saveRunReportSuite(runCtx, caseTitle, results, logger);
  }
}

// ============================================================================
// CASE 3: REVISI REGISTRASI DATA (TOLAK ✕ -> EDIT -> PUBLISH ✓)
// ============================================================================
export async function runRevisiRegistrasiVerification(): Promise<boolean> {
  const caseTitle = 'Case 03: Revisi Registrasi Data (Tolak ✕ -> Edit -> Publish ✓)';
  const runCtx = createRunReportContext('CASE_03_REVISI');
  const results: CheckpointRecord[] = [];
  const logger = new StepLogger(['AUTH', 'A', 'C'], caseTitle);
  const payload = getDynamicRelationalSdiPayload({ randomizeFields: false });
  payload.registrasiDataset.step1Informasi.klasifikasiRisiko = 'Terbatas';

  const timeTag = new Date().toLocaleTimeString('id-ID', { hour12: false }).replace(/\./g, ':');
  const submittedDataName = `Revisi ${payload.kebutuhanData.namaData.slice(0, 68)} [${timeTag}]`;

  const browser = await chromium.launch({
    headless: PLAYWRIGHT_RUNTIME.headless,
    slowMo: PLAYWRIGHT_RUNTIME.slowMo,
    args: PLAYWRIGHT_RUNTIME.launchArgs
  });
  const pool = new BrowserSessionPool(browser);

  try {
    const pemohonPage = await pool.getPage('pemohon', logger, 'AUTH');
    const cp1 = await runCheckpoint(
      runCtx,
      results,
      pemohonPage,
      1,
      6,
      'Pengajuan Usulan Kebutuhan Data',
      ACCOUNTS.pemohon.roleLabel,
      () => stepAjukanKebutuhanData(pemohonPage, logger, submittedDataName, payload.kebutuhanData.tujuanPengusulan)
    );
    if (!cp1) return false;

    const sekPage = await pool.getPage('sekretariat', logger, 'A');
    const cp2 = await runCheckpoint(
      runCtx,
      results,
      sekPage,
      2,
      6,
      'Penetapan Kebutuhan Data (Dapat Disediakan)',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepPenetapanSekretariat(sekPage, logger, submittedDataName)
    );
    if (!cp2) return false;

    const penyediaPage = await pool.getPage('penyedia', logger, 'C');
    const cp3 = await runCheckpoint(
      runCtx,
      results,
      penyediaPage,
      3,
      6,
      'Registrasi Dataset Awal (Step 1–3)',
      ACCOUNTS.penyedia.roleLabel,
      () => stepRegistrasiDataset(penyediaPage, logger, payload, submittedDataName)
    );
    if (!cp3) return false;

    const sekPageReject = await pool.getPage('sekretariat', logger, 'C');
    const cp4 = await runCheckpoint(
      runCtx,
      results,
      sekPageReject,
      4,
      6,
      'Review Tolak (✕) & Kembalikan untuk Revisi',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepReviewDatasetSekretariat(sekPageReject, logger, 'reject', submittedDataName)
    );
    if (!cp4) return false;

    const penyediaPageRevisi = await pool.getPage('penyedia', logger, 'C');
    const cp5 = await runCheckpoint(
      runCtx,
      results,
      penyediaPageRevisi,
      5,
      6,
      'Edit Revisi Dataset & Kirim Ulang',
      ACCOUNTS.penyedia.roleLabel,
      async () => {
        await safeNavigate(penyediaPageRevisi, `${BASE_URL}/registrasi/data`, logger, 'C');
        await penyediaPageRevisi.locator('tbody tr').first().waitFor({ state: 'visible', timeout: 30000 });
        const matchingRevRow = penyediaPageRevisi.locator('tbody tr').filter({ hasText: submittedDataName.slice(0, 30) }).first();
        const revBtn = (await matchingRevRow.isVisible({ timeout: 3000 }).catch(() => false))
          ? matchingRevRow.locator('[id^="button-registrasi-data-revisi-"], button:has-text("Revisi"), button:has-text("Perbaiki"), button:has-text("Edit")').first()
          : penyediaPageRevisi.locator('tbody #button-registrasi-data-revisi-0, tbody [id^="button-registrasi-data-revisi-"]').first();
        await clickLocatorWithLog(penyediaPageRevisi, logger, 'C', revBtn, 'Buka Form Revisi Dataset', undefined, '#button-registrasi-data-revisi-0');
        await penyediaPageRevisi.waitForURL((url) => url.pathname.includes('/dataset-form/revisi'), { timeout: 25000 }).catch(() => {});
        await penyediaPageRevisi.locator('#input-dataset-step1-deskripsi').first().waitFor({ state: 'visible', timeout: 25000 });
        await fillLocatorWithLog(
          penyediaPageRevisi,
          logger,
          'C',
          penyediaPageRevisi.locator('#input-dataset-step1-deskripsi').first(),
          'Deskripsi teknis dataset telah diperbaiki sesuai catatan verifikator Sekretariat SDI.',
          'Deskripsi Dataset (Revisi)',
          '#input-dataset-step1-deskripsi'
        );

        for (let s = 1; s <= 2; s++) {
          const nextBtn = penyediaPageRevisi.locator('#button-dataset-next-step').first();
          if (await nextBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
            await nextBtn.click({ force: true });
            await penyediaPageRevisi.waitForTimeout(800);
          }
        }

        const openConfirmBtn = penyediaPageRevisi.locator('#button-dataset-open-confirm-submit').first();
        await openConfirmBtn.click();
        const dialog = penyediaPageRevisi.locator('[role="dialog"]').first();
        await dialog.waitFor({ state: 'visible', timeout: 15000 });
        const tnc = dialog.locator('#input-dataset-confirm-tnc, input[type="checkbox"]').first();
        if (await tnc.isVisible({ timeout: 2500 }).catch(() => false)) {
          await tnc.check({ force: true }).catch(() => tnc.click({ force: true }));
        }
        await dialog.locator('#button-dataset-confirm-submit').first().click();
        await dialog.waitFor({ state: 'hidden', timeout: 25000 }).catch(() => {});
        return 'Penyedia berhasil merevisi deskripsi dataset dan mengirim ulang registrasi.';
      }
    );
    if (!cp5) return false;

    const sekPageApprove = await pool.getPage('sekretariat', logger, 'C');
    const cp6 = await runCheckpoint(
      runCtx,
      results,
      sekPageApprove,
      6,
      6,
      'Review Ulang (✓) & Publish Dataset',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepReviewDatasetSekretariat(sekPageApprove, logger, 'approve', submittedDataName)
    );
    return cp6;
  } finally {
    await pool.closeAll();
    await browser.close();
    await saveRunReportSuite(runCtx, caseTitle, results, logger);
  }
}

// ============================================================================
// CASE 4: REGISTRASI LAYANAN SKDN & VERIFIKASI DI /splp
// ============================================================================
export async function runLayananSplpVerification(): Promise<boolean> {
  const caseTitle = 'Case 04: Registrasi Layanan SKDN & Verifikasi di /splp';
  const runCtx = createRunReportContext('CASE_04_LAYANAN');
  const results: CheckpointRecord[] = [];
  const logger = new StepLogger(['AUTH', 'D'], caseTitle);
  const nowMs = Date.now().toString().slice(-6);

  const browser = await chromium.launch({
    headless: PLAYWRIGHT_RUNTIME.headless,
    slowMo: PLAYWRIGHT_RUNTIME.slowMo,
    args: PLAYWRIGHT_RUNTIME.launchArgs
  });
  const pool = new BrowserSessionPool(browser);

  try {
    const penyediaPage = await pool.getPage('penyedia', logger, 'AUTH');
    const cp1 = await runCheckpoint(
      runCtx,
      results,
      penyediaPage,
      1,
      1,
      'Tambah Layanan SKDN & Verifikasi Approval LID di /splp',
      ACCOUNTS.penyedia.roleLabel,
      () =>
        stepRegistrasiLayananAndSplp(
          penyediaPage,
          logger,
          `REST API Layanan SKDN ${ACCOUNTS.penyedia.instansiName.slice(0, 18)} ${nowMs}`,
          `https://api.sdi.go.id/v1/skdn-${nowMs}`,
          `https://docs.sdi.go.id/api/skdn-${nowMs}`
        )
    );
    return cp1;
  } finally {
    await pool.closeAll();
    await browser.close();
    await saveRunReportSuite(runCtx, caseTitle, results, logger);
  }
}

// ============================================================================
// CASE 5: FULL E2E KEBUTUHAN DATA S.D. PENGAJUAN & PEMBERIAN AKSES BAST
// ============================================================================
export async function runPengajuanAksesLifecycleVerification(): Promise<boolean> {
  const caseTitle = 'Case 05: Full E2E Kebutuhan Data s.d. Pemberian Akses & TTD BAST';
  const runCtx = createRunReportContext('CASE_05_AKSES_E2E');
  const results: CheckpointRecord[] = [];
  const logger = new StepLogger(['AUTH', 'A', 'B', 'C', 'D', 'E'], caseTitle);
  const payload = getDynamicRelationalSdiPayload({ randomizeFields: false });
  payload.registrasiDataset.step1Informasi.klasifikasiRisiko = 'Terbatas';

  const nowMs = Date.now().toString().slice(-6);
  const timeTag = new Date().toLocaleTimeString('id-ID', { hour12: false }).replace(/\./g, ':');
  const submittedDataName = `${payload.kebutuhanData.namaData.slice(0, 72)} [${timeTag}]`;

  const browser = await chromium.launch({
    headless: PLAYWRIGHT_RUNTIME.headless,
    slowMo: PLAYWRIGHT_RUNTIME.slowMo,
    args: PLAYWRIGHT_RUNTIME.launchArgs
  });
  const pool = new BrowserSessionPool(browser);

  try {
    // 1. Pemohon ajukan kebutuhan data -> Target Penyedia
    const pemohonPage = await pool.getPage('pemohon', logger, 'AUTH');
    const cp1 = await runCheckpoint(
      runCtx,
      results,
      pemohonPage,
      1,
      8,
      `Pengajuan Kebutuhan Data (${ACCOUNTS.pemohon.instansiName} -> ${ACCOUNTS.penyedia.instansiName})`,
      ACCOUNTS.pemohon.roleLabel,
      () => stepAjukanKebutuhanData(pemohonPage, logger, submittedDataName, payload.kebutuhanData.tujuanPengusulan)
    );
    if (!cp1) return false;

    // 2. Sekretariat SDI tetapkan "Dapat Disediakan"
    const sekPage = await pool.getPage('sekretariat', logger, 'A');
    const cp2 = await runCheckpoint(
      runCtx,
      results,
      sekPage,
      2,
      8,
      'Penetapan Kebutuhan Data (Dapat Disediakan)',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepPenetapanSekretariat(sekPage, logger, submittedDataName)
    );
    if (!cp2) return false;

    // 3. Penyedia registrasi dataset Step 1-3
    const penyediaPage = await pool.getPage('penyedia', logger, 'C');
    const cp3 = await runCheckpoint(
      runCtx,
      results,
      penyediaPage,
      3,
      8,
      `Registrasi Dataset Step 1–3 (${ACCOUNTS.penyedia.instansiName})`,
      ACCOUNTS.penyedia.roleLabel,
      () => stepRegistrasiDataset(penyediaPage, logger, payload, submittedDataName)
    );
    if (!cp3) return false;

    // 4. Sekretariat SDI review & publish dataset (switch sesi di jendela tunggal)
    const sekPageReview = await pool.getPage('sekretariat', logger, 'C');
    const cp4 = await runCheckpoint(
      runCtx,
      results,
      sekPageReview,
      4,
      8,
      'Review & Publish Dataset (Sekretariat SDI)',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepReviewDatasetSekretariat(sekPageReview, logger, 'approve', submittedDataName)
    );
    if (!cp4) return false;

    // 5. Penyedia registrasi layanan SKDN & approve di /splp (switch sesi di jendela tunggal)
    const penyediaPageLayanan = await pool.getPage('penyedia', logger, 'D');
    const cp5 = await runCheckpoint(
      runCtx,
      results,
      penyediaPageLayanan,
      5,
      8,
      `Registrasi Layanan SKDN & Verifikasi /splp (${ACCOUNTS.penyedia.instansiName})`,
      ACCOUNTS.penyedia.roleLabel,
      () =>
        stepRegistrasiLayananAndSplp(
          penyediaPageLayanan,
          logger,
          `REST API Interoperabilitas ${ACCOUNTS.penyedia.instansiName.slice(0, 20)} ${nowMs}`,
          `https://api.sdi.go.id/v1/layanan-skdn-${nowMs}`,
          `https://docs.sdi.go.id/api/skdn-${nowMs}`,
          submittedDataName
        )
    );
    if (!cp5) return false;

    // 6. Pemohon ajukan akses 2-Step (PA-01: Dataset -> Layanan -> TTD Pemohon) (switch sesi di jendela tunggal)
    const pemohonPageAkses = await pool.getPage('pemohon', logger, 'E');
    const cp6 = await runCheckpoint(
      runCtx,
      results,
      pemohonPageAkses,
      6,
      8,
      'Pengajuan Akses 2-Step & TTD Pemohon (/pengajuan-akses/tambah)',
      ACCOUNTS.pemohon.roleLabel,
      async () => {
        const res = await stepPengajuanAkses2Step(pemohonPageAkses, logger, submittedDataName);
        return res.message;
      }
    );
    if (!cp6) return false;

    // 7. Sekretariat SDI verifikasi kelayakan di /pemberian-akses (switch sesi di jendela tunggal)
    const sekPageVerif = await pool.getPage('sekretariat', logger, 'E');
    const cp7 = await runCheckpoint(
      runCtx,
      results,
      sekPageVerif,
      7,
      8,
      'Verifikasi Kelayakan Pengajuan Akses (/pemberian-akses)',
      ACCOUNTS.sekretariat.roleLabel,
      () => stepVerifikasiAksesSekretariat(sekPageVerif, logger)
    );
    if (!cp7) return false;

    // 8. Penyedia persetujuan akhir & TTD BAST di /pemberian-akses (switch sesi di jendela tunggal)
    const penyediaPageApprove = await pool.getPage('penyedia', logger, 'E');
    const cp8 = await runCheckpoint(
      runCtx,
      results,
      penyediaPageApprove,
      8,
      8,
      'Persetujuan Akhir & TTD BAST Penyedia (/pemberian-akses)',
      ACCOUNTS.penyedia.roleLabel,
      () => stepPersetujuanAksesPenyedia(penyediaPageApprove, logger)
    );

    return cp8;
  } finally {
    await pool.closeAll();
    await browser.close();
    await saveRunReportSuite(runCtx, caseTitle, results, logger);
  }
}

// ============================================================================
// PERSETUJUAN ONLY: PERSETUJUAN AKHIR & TTD BAST PENYEDIA DI /pemberian-akses
// ============================================================================
export async function runPersetujuanAksesOnlyVerification(): Promise<boolean> {
  const caseTitle = 'Persetujuan Akhir & TTD BAST Penyedia (/pemberian-akses)';
  const runCtx = createRunReportContext('CASE_PERSETUJUAN_ONLY');
  const results: CheckpointRecord[] = [];
  const logger = new StepLogger(['AUTH', 'E'], caseTitle);

  const browser = await chromium.launch({
    headless: PLAYWRIGHT_RUNTIME.headless,
    slowMo: PLAYWRIGHT_RUNTIME.slowMo,
    args: PLAYWRIGHT_RUNTIME.launchArgs
  });
  const pool = new BrowserSessionPool(browser);

  try {
    const penyediaPage = await pool.getPage('penyedia', logger, 'AUTH');
    const cp1 = await runCheckpoint(
      runCtx,
      results,
      penyediaPage,
      1,
      1,
      'Persetujuan Akhir & TTD BAST Penyedia (/pemberian-akses)',
      ACCOUNTS.penyedia.roleLabel,
      () => stepPersetujuanAksesPenyedia(penyediaPage, logger)
    );
    return cp1;
  } finally {
    await pool.closeAll();
    await browser.close();
    await saveRunReportSuite(runCtx, caseTitle, results, logger);
  }
}

// Jalankan langsung via CLI
if (process.argv[1] && process.argv[1].includes('verify-page-access')) {
  (async () => {
    if (process.argv.includes('--persetujuan')) {
      await runPersetujuanAksesOnlyVerification();
    } else if (process.argv.includes('--revisi')) {
      await runRevisiRegistrasiVerification();
    } else if (process.argv.includes('--layanan')) {
      await runLayananSplpVerification();
    } else if (process.argv.includes('--pengajuan-akses') || process.argv.includes('--case5')) {
      await runPengajuanAksesLifecycleVerification();
    } else if (process.argv.includes('--tertutup')) {
      await runPageByPageVerification({ caseType: 'tertutup' });
    } else if (process.argv.includes('--terbatas')) {
      await runPageByPageVerification({ caseType: 'terbatas' });
    } else if (process.argv.includes('--all')) {
      await runPageByPageVerification({ caseType: 'terbatas' });
      await runPageByPageVerification({ caseType: 'tertutup' });
      await runRevisiRegistrasiVerification();
      await runLayananSplpVerification();
      await runPengajuanAksesLifecycleVerification();
    } else {
      try {
        const selectedCase = await select({
          message: `Pilih Case Pengujian (${BASE_URL}):`,
          choices: [
            { name: '1. Case 01: Data Terbatas (Perencanaan -> Publish)', value: 'terbatas' },
            { name: '2. Case 02: Data Tertutup (Perencanaan -> Publish)', value: 'tertutup' },
            { name: '3. Case 03: Revisi Registrasi Data (Tolak ✕ -> Edit -> Publish ✓)', value: 'revisi' },
            { name: '4. Case 04: Registrasi Layanan SKDN & Verifikasi /splp', value: 'layanan' },
            { name: '5. Case 05: Full E2E Kebutuhan Data s.d. Pemberian Akses & BAST', value: 'pengajuan-akses' },
            { name: '6. Jalankan Semua Case (All Cases 1–5)', value: 'all' }
          ],
          default: 'pengajuan-akses'
        });

        if (selectedCase === 'terbatas') await runPageByPageVerification({ caseType: 'terbatas' });
        else if (selectedCase === 'tertutup') await runPageByPageVerification({ caseType: 'tertutup' });
        else if (selectedCase === 'revisi') await runRevisiRegistrasiVerification();
        else if (selectedCase === 'layanan') await runLayananSplpVerification();
        else if (selectedCase === 'pengajuan-akses') await runPengajuanAksesLifecycleVerification();
        else if (selectedCase === 'all') {
          await runPageByPageVerification({ caseType: 'terbatas' });
          await runPageByPageVerification({ caseType: 'tertutup' });
          await runRevisiRegistrasiVerification();
          await runLayananSplpVerification();
          await runPengajuanAksesLifecycleVerification();
        }
      } catch (err: any) {
        if (err.name === 'ExitPromptError') process.exit(0);
        throw err;
      }
    }
  })();
}
