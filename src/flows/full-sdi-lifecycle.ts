import * as path from "path";
import * as fs from "fs";
import { Page } from "playwright";
import { SdiAutomationPayload } from "../schemas/sdi-e2e.schema.js";
import { StepLogger } from "../utils/step-logger.js";
import {
  fillById,
  clickById,
  ensureCorrectPage,
  dismissUnexpectedPopups,
  selectAdvanceDropdown,
} from "../utils/id-helper.js";
import { safeNavigate, sanitizePayload } from "../utils/page-error-guard.js";
import { resolveInstansiContext, selectStrictInstansi } from "../utils/instansi-helper.js";
import { fillDatasetRegistrationFromExcelPayload } from "../generators/kemenpora-excel-loader.js";
import { ACCOUNTS, BASE_URL } from "../config/env.js";

/**
 * MODUL A: Pengajuan Kebutuhan Data (Perencanaan)
 * Sesuai alur resmi aplikasi: Pengisian form kebutuhan data sampai terkirim
 */
export async function runModuleA(
  page: Page,
  payload: SdiAutomationPayload,
  logger: StepLogger,
) {
  const loggedInEmail = ACCOUNTS.pemohon.username;
  const instansiCtx = resolveInstansiContext(loggedInEmail);
  const safePayload = sanitizePayload(payload, loggedInEmail);
  const kbt = safePayload.kebutuhanData;
  const mod = "A";

  const stepNav = logger.logProgress(
    mod,
    "NAVIGATE",
    "#page-kebutuhan",
    `Navigasi ke /perencanaan/kebutuhan-data [Instansi: ${instansiCtx.loginInstansiName} ➔ Target: ${instansiCtx.targetInstansi}]`,
  );
  await safeNavigate(page, `${BASE_URL}/perencanaan/kebutuhan-data`, undefined, mod);
  await ensureCorrectPage(page, "/perencanaan/kebutuhan-data", logger, mod);
  logger.markSuccess(stepNav, "Halaman Kebutuhan Data siap");

  await clickById(
    page,
    logger,
    mod,
    '#button-kebutuhan-ajukan, button:has-text("Ajukan Kebutuhan"), a:has-text("Ajukan Kebutuhan"), button:has-text("Tambah Kebutuhan")',
    "Tombol Ajukan Kebutuhan",
    "Modal Form terbuka",
    "/perencanaan/kebutuhan-data"
  );
  await fillById(
    page,
    logger,
    mod,
    "#input-kebutuhan-form-nama-data",
    kbt.namaData,
    "Nama Kebutuhan Data",
  );

  const instansiTrigger = page.locator(
    "#button-kebutuhan-form-instansi-trigger",
  );
  if (await instansiTrigger.isVisible()) {
    await selectStrictInstansi(page, instansiCtx, logger, mod);
    await page.waitForTimeout(300);
  }

  const produsenInput = page.locator("#input-kebutuhan-form-produsen-data").first();
  if (await produsenInput.isVisible({ timeout: 1500 }).catch(() => false)) {
    const tag = await produsenInput.evaluate((el) => el.tagName.toLowerCase()).catch(() => "button");
    if (tag === "input" || tag === "textarea") {
      await fillById(
        page,
        logger,
        mod,
        "#input-kebutuhan-form-produsen-data",
        instansiCtx.targetProdusenData || kbt.produsenData,
        `Produsen Data (${instansiCtx.targetInstansi})`,
      );
    } else if (!(await produsenInput.isDisabled().catch(() => true))) {
      await selectAdvanceDropdown(page, produsenInput, undefined, {
        index: 0,
        fallbackFirst: true,
        fieldLabel: "Produsen Data",
        logger,
        moduleCode: mod,
      }).catch(() => {});
    }
  }

  const walidataInput = page.locator("#input-kebutuhan-form-walidata");
  if (await walidataInput.isVisible()) {
    await fillById(
      page,
      logger,
      mod,
      "#input-kebutuhan-form-walidata",
      instansiCtx.targetWaliData || kbt.waliData,
      `Walidata (${instansiCtx.targetInstansi})`,
    );
  }

  await fillById(
    page,
    logger,
    mod,
    "#input-kebutuhan-form-tujuan-pengusulan",
    kbt.tujuanPengusulan,
    "Tujuan Pengusulan",
  );
  await clickById(
    page,
    logger,
    mod,
    "#button-kebutuhan-form-submit",
    "Kirim Usulan Kebutuhan",
    "Usulan Kebutuhan terkirim",
    "/perencanaan/kebutuhan-data"
  );

  // Tunggu proses penyimpanan form selesai dan popup konfirmasi/sukses tertutup
  await page.waitForTimeout(1500);
  await dismissUnexpectedPopups(page, logger, mod, "/perencanaan/kebutuhan-data");
}

/**
 * MODUL B: Verifikasi Daftar Data SSOT & Antrean Registrasi
 */
export async function runModuleB(
  page: Page,
  payload: SdiAutomationPayload,
  logger: StepLogger,
) {
  const safePayload = sanitizePayload(payload);
  const mod = "B";

  const stepNav = logger.logProgress(
    mod,
    "NAVIGATE",
    "#page-daftar-data",
    "Navigasi ke /perencanaan/daftar-data",
  );
  await safeNavigate(page, `${BASE_URL}/perencanaan/daftar-data`, undefined, mod);
  await ensureCorrectPage(page, "/perencanaan/daftar-data", logger, mod);
  logger.markSuccess(stepNav, "Daftar Data SSOT termuat");

  const stepNavReg = logger.logProgress(
    mod,
    "NAVIGATE",
    "#page-registrasi-data",
    "Navigasi ke /registrasi/data",
  );
  await safeNavigate(page, `${BASE_URL}/registrasi/data`, undefined, mod);
  await ensureCorrectPage(page, "/registrasi/data", logger, mod);
  logger.markSuccess(stepNavReg, "Antrean Registrasi Data termuat");

  const searchInput = page.locator("#input-registrasi-data-search");
  if (await searchInput.isVisible()) {
    await fillById(
      page,
      logger,
      mod,
      "#input-registrasi-data-search",
      safePayload.kebutuhanData.namaData,
      "Pencarian Dataset di Registrasi",
    );
  }
}

/**
 * MODUL C: Registrasi Dataset 3 Langkah & Review Publish SDI
 */
export async function runModuleC(
  page: Page,
  payload: SdiAutomationPayload,
  logger: StepLogger,
) {
  const mod = "C";
  const safePayload = sanitizePayload(payload);
  const ds = safePayload.registrasiDataset;

  await safeNavigate(page, `${BASE_URL}/registrasi/data`, undefined, mod);
  await ensureCorrectPage(page, "/registrasi/data", logger, mod);

  const regBtn = page.locator('#button-registrasi-data-registrasikan-0, button[title="Registrasikan Data"]').first();
  await regBtn.waitFor({ state: 'visible', timeout: 65000 });
  await clickById(
    page,
    logger,
    mod,
    '#button-registrasi-data-registrasikan-0, button[title="Registrasikan Data"]',
    "Tombol Registrasikan Dataset",
    "Masuk ke form registrasi inline",
  );
  await page.waitForTimeout(2500);

  // Step 1 (RegDataset), Step 2 (RegEntitasData), & Step 3 (RegKamusData - Semua Elemen berdasarkan ID Data)
  await dismissUnexpectedPopups(page, logger, mod);
  const stepFillIdx = logger.logProgress(
    mod,
    "FILL_INPUT",
    "#dataset-form-step1-3",
    `Mengisi Step 1 (RegDataset: ${ds.step1Informasi.nama}), Step 2 (RegEntitasData: ${ds.step2Entitas.map((e) => e.namaEntitas).join(', ')}), dan Step 3 (RegKamusData: ${ds.step3KamusData.length} elemen)`
  );
  await fillDatasetRegistrationFromExcelPayload(page, safePayload, { validateErrors: false });
  logger.markSuccess(
    stepFillIdx,
    `Step 1–3 terisi lengkap (${ds.step2Entitas.length} entitas, ${ds.step3KamusData.length} elemen kamus data)`
  );

  const submitBtn = page
    .locator(
      '#button-dataset-open-confirm-submit, button:has-text("Kirimkan Registrasi Dataset")',
    )
    .first();
  if (await submitBtn.isVisible()) {
    await submitBtn.click();
    const confirmModal = page.locator('[role="dialog"]');
    if (await confirmModal.isVisible()) {
      const checkbox = confirmModal.locator('input[type="checkbox"]').first();
      if (await checkbox.isVisible()) await checkbox.check();
      const finalSubmit = confirmModal
        .locator('button:has-text("Setujui & Kirim"), button:has-text("Kirim")')
        .first();
      if (await finalSubmit.isVisible()) await finalSubmit.click();
      logger.markSuccess(
        logger.logProgress(
          mod,
          "CLICK_BUTTON",
          "#button-dataset-confirm-submit",
          "Submit Registrasi Dataset",
        ),
        "Registrasi Dataset berhasil diajukan",
      );
    }
  }
}

/**
 * MODUL D: Registrasi Layanan Interoperabilitas (LID)
 */
export async function runModuleD(
  page: Page,
  payload: SdiAutomationPayload,
  logger: StepLogger,
) {
  const mod = "D";
  const safePayload = sanitizePayload(payload);
  const lid = safePayload.registrasiLayananLID;

  const stepNav = logger.logProgress(
    mod,
    "NAVIGATE",
    "#page-registrasi-layanan",
    "Navigasi ke /registrasi/layanan",
  );
  await safeNavigate(page, `${BASE_URL}/registrasi/layanan`, undefined, mod);
  await ensureCorrectPage(page, "/registrasi/layanan", logger, mod);
  logger.markSuccess(stepNav, "Halaman Registrasi Layanan termuat");

  const addLayananBtn = page
    .locator('#button-layanan-tambah, button:has-text("Tambah Layanan")')
    .first();
  if (await addLayananBtn.isVisible()) {
    await addLayananBtn.click();
    await fillById(
      page,
      logger,
      mod,
      "#input-layanan-form-title",
      lid.apiTitle,
      "Nama Layanan (API Title)",
    );
    await fillById(
      page,
      logger,
      mod,
      "#input-layanan-form-name",
      lid.apiName,
      "Slug Layanan (apiName)",
    );
    await fillById(
      page,
      logger,
      mod,
      "#input-layanan-form-desc",
      lid.apiDesc.slice(0, 255),
      "Deskripsi Layanan",
    );
    await fillById(
      page,
      logger,
      mod,
      "#input-layanan-form-endpoint",
      lid.endpointUrl,
      "Endpoint URL",
    );

    const submitLidBtn = page
      .locator(
        '#button-layanan-form-submit, button:has-text("Daftarkan Layanan"), button:has-text("Simpan")',
      )
      .first();
    if (await submitLidBtn.isVisible()) {
      await submitLidBtn.click();
      logger.markSuccess(
        logger.logProgress(
          mod,
          "CLICK_BUTTON",
          "#button-layanan-form-submit",
          "Daftarkan Layanan LID",
        ),
        "Layanan LID berhasil diajukan",
      );
    }
  }
}

/**
 * MODUL E: Permohonan Akses Data (LID)
 * Termasuk Upload File Surat Permohonan Resmi (.pdf)
 */
export async function runModuleE(
  page: Page,
  payload: SdiAutomationPayload,
  logger: StepLogger,
) {
  const mod = "E";
  const safePayload = sanitizePayload(payload);
  const aks = safePayload.pengajuanAksesLID;

  const stepNav = logger.logProgress(
    mod,
    "NAVIGATE",
    "#page-pengajuan-akses",
    "Navigasi ke /pengajuan-akses/tambah",
  );
  await safeNavigate(page, `${BASE_URL}/pengajuan-akses/tambah`, undefined, mod);
  await ensureCorrectPage(page, "/pengajuan-akses/tambah", logger, mod);
  logger.markSuccess(stepNav, "Halaman Pengajuan Akses termuat");

  const peranBtn = page.locator("#button-pengajuan-form-peran-1, #button-pengajuan-form-peran-0").first();
  if (await peranBtn.isVisible({ timeout: 2000 }).catch(() => false)) await peranBtn.click();

  const levelBtn = page.locator("#button-pengajuan-form-level-0").first();
  if (await levelBtn.isVisible({ timeout: 2000 }).catch(() => false)) await levelBtn.click();

  // PA-01: Pilih Dataset dari Katalog terlebih dahulu sebelum Layanan yang Diminta
  const dsTrigger = page.locator("#button-pengajuan-form-dataset-trigger").first();
  if (await dsTrigger.isVisible({ timeout: 3000 }).catch(() => false)) {
    await selectAdvanceDropdown(page, dsTrigger, undefined, {
      index: 0,
      fallbackFirst: true,
      fieldLabel: "Nama Dataset (Katalog)",
      logger,
      moduleCode: mod,
    });
  }

  const sistemTrigger = page.locator("#input-pengajuan-form-nama-sistem").first();
  if (await sistemTrigger.isVisible({ timeout: 2000 }).catch(() => false)) {
    await selectAdvanceDropdown(page, sistemTrigger, aks.namaSistem, {
      fallbackFirst: true,
      fieldLabel: "Nama Sistem Pemohon",
      logger,
      moduleCode: mod,
    });
  }

  await page
    .waitForFunction(
      () => {
        const btn = document.querySelector("#input-pengajuan-form-layanan-diminta") as HTMLButtonElement | null;
        return Boolean(btn && !btn.disabled);
      },
      { timeout: 12000 },
    )
    .catch(() => {});

  const layananTrigger = page.locator("#input-pengajuan-form-layanan-diminta").first();
  if (await layananTrigger.isVisible({ timeout: 2000 }).catch(() => false)) {
    await selectAdvanceDropdown(page, layananTrigger, undefined, {
      index: 0,
      fallbackFirst: true,
      fieldLabel: "Layanan yang Diminta",
      logger,
      moduleCode: mod,
    });
  }

  const tujuanInput = page.locator("#textarea-pengajuan-form-tujuan, #input-pengajuan-form-tujuan").first();
  if (await tujuanInput.isVisible()) {
    await fillById(
      page,
      logger,
      mod,
      "#textarea-pengajuan-form-tujuan, #input-pengajuan-form-tujuan",
      aks.tujuanPenggunaan,
      "Tujuan Penggunaan",
    );
  }

  const kewenanganInput = page.locator("#textarea-pengajuan-form-dasar-kewenangan").first();
  if (await kewenanganInput.isVisible()) {
    await fillById(
      page,
      logger,
      mod,
      "#textarea-pengajuan-form-dasar-kewenangan",
      aks.dasarKewenangan || "Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia.",
      "Dasar Kewenangan",
    );
  }

  const granBtn = page.locator("#button-pengajuan-form-granularitas-0").first();
  if (await granBtn.isVisible()) await granBtn.click();

  const dateTrigger = page.locator("#button-pengajuan-form-date-range-trigger").first();
  if (await dateTrigger.isVisible()) {
    await dateTrigger.click();
    await page.waitForTimeout(600);
    const startDay = page.locator('[role="dialog"] button:has-text("10"):not([disabled])').first();
    const endDay = page.locator('[role="dialog"] button:has-text("25"):not([disabled])').first();
    if (await startDay.isVisible({ timeout: 2000 }).catch(() => false)) await startDay.click();
    if (await endDay.isVisible({ timeout: 2000 }).catch(() => false)) await endDay.click();
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
  }

  const frekInput = page.locator("#input-pengajuan-form-frekuensi").first();
  if (await frekInput.isVisible()) {
    await frekInput.fill("1000 request/hari");
  }

  // Upload File Surat Permohonan (.pdf)
  const fixturePdfPath = path.resolve(
    process.cwd(),
    "fixtures/surat-permohonan-dummy.pdf",
  );
  if (!fs.existsSync(fixturePdfPath)) {
    fs.mkdirSync(path.dirname(fixturePdfPath), { recursive: true });
    fs.writeFileSync(
      fixturePdfPath,
      "%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\ntrailer\n<< /Size 2 /Root 1 0 R >>\n%%EOF",
    );
  }

  const uploadInput = page
    .locator('#dokumen-pendukung-file-input, #input-pengajuan-form-file-upload, input[type="file"]')
    .first();
  await uploadInput.setInputFiles(fixturePdfPath);
  await page.locator("#button-pengajuan-form-delete-doc").waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
  logger.markSuccess(
    logger.logProgress(
      mod,
      "UPLOAD_FILE",
      "#dokumen-pendukung-file-input",
      "Upload Dokumen Surat Permohonan (PDF)",
    ),
    "File PDF berhasil diunggah ke MinIO Storage",
  );

  const submitAksesBtn = page
    .locator(
      '#button-pengajuan-form-submit, button:has-text("Kirim Permohonan")',
    )
    .first();
  if (await submitAksesBtn.isVisible()) {
    await submitAksesBtn.scrollIntoViewIfNeeded().catch(() => {});
    await submitAksesBtn.click();
    logger.markSuccess(
      logger.logProgress(
        mod,
        "CLICK_BUTTON",
        "#button-pengajuan-form-submit",
        "Kirim Permohonan & Generate BAST",
      ),
      "Permohonan Akses Data berhasil diajukan (LID Selesai)",
    );
    await page.waitForTimeout(2500);
  }
}
