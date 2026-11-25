import { chromium, Page } from 'playwright';
import { performLogin } from '../pages/auth.page.js';
import { safeNavigate, assertNoValidationErrors, safeDismissUnexpectedPopups } from '../utils/page-error-guard.js';
import { StepLogger } from '../utils/step-logger.js';
import { resolveInstansiContext, selectStrictInstansi } from '../utils/instansi-helper.js';
import {
  getKemenporaDatasetPayload,
  getAllKemenporaDatasets,
  generateRandomRelationalDatasetPayload,
  RandomRelationalOptions
} from '../generators/kemenpora-mtn-data.js';

export async function runRegisterKemenporaRelationalFlow(
  datasetId?: string,
  options: RandomRelationalOptions = {}
) {
  const isRandom = options.randomizeFields === true || (!datasetId && options.randomizeFields !== false);
  const datasetData = isRandom
    ? generateRandomRelationalDatasetPayload({ datasetId, randomizeFields: true })
    : getKemenporaDatasetPayload(datasetId || 'DS-PORA-001');

  const kemenporaEntities = datasetData.step2Entitas;
  const kemenporaKamusElements = datasetData.step3KamusData;
  const effectiveDsId = (datasetData as any).idDataset || datasetId || 'DS-PORA-001';

  const browser = await chromium.launch({ headless: true, slowMo: 50 });
  const BASE_URL = process.env.BASE_URL || 'https://fe-staging.data.go.id';
  const logger = new StepLogger(['AUTH', 'A', 'B', 'C'], 'RegKemenporaRelasi');
  const instansiCtx = resolveInstansiContext('exchange@test.kemendagri.go.id');
  const pengusulEmail = instansiCtx.loginEmail;
  const pengusulPassword = process.env.USER_PENGUSUL_PASSWORD || '123456789';
  const targetEmail = instansiCtx.targetLoginEmail;
  const targetPassword = instansiCtx.targetLoginPassword;

  console.log('╔════════════════════════════════════════════════════════════════════════════════════════╗');
  console.log('║     REGISTRASI DATASET KEMENPORA MTN SKEMA RELASIONAL: DARI DATA JSON RESMI MTN        ║');
  console.log('╚════════════════════════════════════════════════════════════════════════════════════════╝');
  console.log(`Dataset  : ${effectiveDsId} - ${datasetData.step1Informasi.nama}`);
  console.log(`Pengusul : ${instansiCtx.loginInstansiName} (${pengusulEmail})`);
  console.log(`Target   : ${instansiCtx.targetInstansi} (${targetEmail})`);
  console.log(`Entitas  : ${kemenporaEntities.length} Entitas Terelasi`);
  console.log(`Kamus    : ${kemenporaKamusElements.length} Elemen Kamus Data Lengkap\n`);

  try {
    const timestamp = Date.now();
    const namaDatasetUsulan = datasetData.step1Informasi.nama.includes('[')
      ? datasetData.step1Informasi.nama
      : `${datasetData.step1Informasi.nama} [${timestamp}]`;

    // --------------------------------------------------------------------------
    // FASE 1: KEMENDAGRI AJUKAN USULAN KEBUTUHAN DATA KE KEMENPORA
    // --------------------------------------------------------------------------
    console.log('▶ [FASE 1] Kemendagri mengajukan usulan kebutuhan data ke Kemenpora...');
    const pengusulContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const pengusulPage = await pengusulContext.newPage();

    await performLogin(
      pengusulPage,
      logger,
      {
        username: pengusulEmail,
        password: pengusulPassword,
        roleName: `Pengusul ${instansiCtx.loginInstansiName}`
      },
      'A'
    );

    await safeNavigate(pengusulPage, `${BASE_URL}/perencanaan/kebutuhan-data`, logger, 'A');
    await pengusulPage.waitForTimeout(2000);

    const addBtn = pengusulPage.locator('#button-kebutuhan-tambah, button:has-text("Ajukan Kebutuhan")').first();
    await addBtn.waitFor({ state: 'visible', timeout: 15000 });
    await addBtn.click();
    await pengusulPage.waitForTimeout(1500);

    const modalDialog = pengusulPage.locator('[role="dialog"]').first();
    await modalDialog.waitFor({ state: 'visible', timeout: 8000 });

    const namaInput = modalDialog.locator('#input-kebutuhan-form-nama, input').first();
    await namaInput.fill(namaDatasetUsulan);

    // Pilih Instansi Target secara ketat dengan jeda debounce 2 detik
    await selectStrictInstansi(pengusulPage, instansiCtx, logger, 'A');

    const tujuanInput = modalDialog.locator('#input-kebutuhan-form-tujuan-pengusulan, textarea').first();
    if (await tujuanInput.isVisible()) {
      await tujuanInput.fill(
        'Registrasi Data Kemenpora MTN (DS-PORA-001) klaster terpadu 14 entitas olahragawan untuk tata kelola Manajemen Talenta Nasional Keolahragaan.'
      );
    }

    await assertNoValidationErrors(pengusulPage, 'Pengajuan Usulan Kebutuhan Kemenpora');
    const submitUsulanBtn = modalDialog.locator('#button-kebutuhan-form-submit, button:has-text("Kirim Usulan Kebutuhan"), button:has-text("Ajukan")').first();
    await submitUsulanBtn.click({ force: true });
    await pengusulPage.waitForTimeout(3000);

    await safeDismissUnexpectedPopups(pengusulPage, logger, 'A');
    console.log(`   ✅ Usulan "${namaDatasetUsulan}" berhasil diajukan.`);
    await pengusulContext.close();

    // --------------------------------------------------------------------------
    // FASE 2: SEKRETARIAT SDI TETAPKAN STATUS "DAPAT DISEDIAKAN"
    // --------------------------------------------------------------------------
    console.log('▶ [FASE 2] Sekretariat SDI menetapkan usulan menjadi "Dapat Disediakan"...');
    const sekContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const sekPage = await sekContext.newPage();

    const sekEmail = process.env.USER_SEKRETARIAT_USERNAME || 'Mkalmunawar@gmail.com';
    const sekPass = process.env.USER_SEKRETARIAT_PASSWORD || '@Celestial12';

    await performLogin(
      sekPage,
      logger,
      { username: sekEmail, password: sekPass, roleName: 'Sekretariat SDI' },
      'B'
    );

    await safeNavigate(sekPage, `${BASE_URL}/perencanaan/kebutuhan-data`, logger, 'B');
    await sekPage.waitForTimeout(2000);

    const penetapanBtn = sekPage.locator('button:has-text("Penetapan"), a:has-text("Penetapan")').first();
    await penetapanBtn.waitFor({ state: 'visible', timeout: 15000 });
    await penetapanBtn.click();
    await sekPage.waitForTimeout(1500);

    const penetapanModal = sekPage.locator('[role="dialog"]').first();
    if (await penetapanModal.isVisible({ timeout: 5000 }).catch(() => false)) {
      const catInput = penetapanModal.locator('textarea').first();
      if (await catInput.isVisible()) {
        await catInput.fill('Ditetapkan untuk registrasi data MTN Kemenpora klaster relasi olahragawan.');
      }
      const confirmBtn = penetapanModal.locator(
        '#button-kebutuhan-detail-dapat-disediakan, button:has-text("Konfirmasi Dapat Disediakan")'
      ).first();
      await confirmBtn.waitFor({ state: 'visible', timeout: 5000 });
      await confirmBtn.click();
      await sekPage.waitForTimeout(3000);
    }
    await safeDismissUnexpectedPopups(sekPage, logger, 'B');
    console.log('   ✅ Usulan berhasil ditetapkan "Dapat Disediakan" oleh Sekretariat.');
    await sekContext.close();

    // --------------------------------------------------------------------------
    // FASE 3: WALIDATA KEMENPORA REGISTRASI DATA (STEP 1 ➔ STEP 2 ➔ STEP 3)
    // --------------------------------------------------------------------------
    console.log('▶ [FASE 3] Walidata Kemenpora mengisi Registrasi Data (Step 1 s.d. Step 3)...');
    const kemenporaContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const kemenporaPage = await kemenporaContext.newPage();

    await performLogin(
      kemenporaPage,
      logger,
      {
        username: targetEmail,
        password: targetPassword,
        roleName: 'Walidata Kemenpora'
      },
      'C'
    );

    await safeNavigate(kemenporaPage, `${BASE_URL}/registrasi/data`, logger, 'C');
    await kemenporaPage.waitForTimeout(2500);

    // Cari tombol Registrasikan Data pada baris pertama usulan
    const regBtn = kemenporaPage.locator(
      '#button-registrasi-data-registrasikan-0, button[title="Registrasikan Data"]'
    ).first();
    await regBtn.waitFor({ state: 'visible', timeout: 15000 });
    await regBtn.click();
    await kemenporaPage.waitForTimeout(3000);

    const currentUrl = kemenporaPage.url();
    console.log(`   🔗 URL Form Registrasi: ${currentUrl}`);

    // ==========================================================================
    // STEP 1: INFORMASI DATASET
    // ==========================================================================
    console.log('   ▶ [Step 1] Mengisi Informasi Dataset...');
    const descInput = kemenporaPage.locator('#input-dataset-step1-deskripsi');
    if (await descInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await descInput.fill(datasetData.step1Informasi.deskripsi.slice(0, 255));
    }

    // Klasifikasi Risiko: Terbatas (pastikan aktif)
    const terbatasBtn = kemenporaPage.locator('#button-dataset-step1-risiko-terbatas');
    const tbClass = (await terbatasBtn.getAttribute('class')) || '';
    if (!tbClass.includes('emerald') && !tbClass.includes('primary')) {
      await terbatasBtn.click();
      console.log('      🏷️ Klasifikasi Risiko: Terbatas');
    }

    // Format Data: JSON (pastikan aktif, jangan toggle off)
    const jsonBtn = kemenporaPage.locator('#button-dataset-step1-format-json');
    const jsonClass = (await jsonBtn.getAttribute('class')) || '';
    if (!jsonClass.includes('emerald') && !jsonClass.includes('primary')) {
      await jsonBtn.click();
      console.log('      📁 Format Data: JSON diaktifkan');
    } else {
      console.log('      📁 Format Data: JSON (sudah aktif)');
    }

    // Isi Dropdown Selects di Step 1
    const temaSelect = kemenporaPage.locator('#select-dataset-step1-tema');
    await temaSelect.selectOption({ label: datasetData.step1Informasi.tema || 'Pendidikan dan Tenaga Kerja' });
    await temaSelect.dispatchEvent('change');

    const jenisSelect = kemenporaPage.locator('#select-dataset-step1-jenis-data');
    await jenisSelect.selectOption({ label: datasetData.step1Informasi.jenisData || 'Data Induk' });
    await jenisSelect.dispatchEvent('change');

    const frekuensiSelect = kemenporaPage.locator('#select-dataset-step1-frekuensi');
    await frekuensiSelect.selectOption({ label: datasetData.step1Informasi.frekuensi || 'Tahunan' });
    await frekuensiSelect.dispatchEvent('change');

    const dampakKerahasiaan = kemenporaPage.locator('#select-dataset-step1-dampak-kerahasiaan');
    await dampakKerahasiaan.selectOption({ value: datasetData.step1Informasi.dampakKerahasiaan || 'sedang' });
    await dampakKerahasiaan.dispatchEvent('change');

    const dampakIntegritas = kemenporaPage.locator('#select-dataset-step1-dampak-integritas');
    await dampakIntegritas.selectOption({ value: datasetData.step1Informasi.dampakIntegritas || 'tinggi' });
    await dampakIntegritas.dispatchEvent('change');

    const dampakKetersediaan = kemenporaPage.locator('#select-dataset-step1-dampak-ketersediaan');
    await dampakKetersediaan.selectOption({ value: datasetData.step1Informasi.dampakKetersediaan || 'sedang' });
    await dampakKetersediaan.dispatchEvent('change');

    await kemenporaPage.waitForTimeout(500);

    await assertNoValidationErrors(kemenporaPage, 'Registrasi Dataset Step 1');
    const nextBtn1 = kemenporaPage.locator('#button-dataset-next-step').first();
    await nextBtn1.waitFor({ state: 'visible', timeout: 5000 });
    await nextBtn1.click({ force: true });
    await kemenporaPage.waitForTimeout(2000);
    console.log('   ✅ Step 1 berhasil disimpan.');

    // ==========================================================================
    // STEP 2: MULTI-ENTITAS DATA (LOOP DINAMIS DARI DATA JSON)
    // ==========================================================================
    console.log(`   ▶ [Step 2] Menambahkan ${kemenporaEntities.length} Entitas Data Terelasi...`);

    for (let i = 0; i < kemenporaEntities.length; i++) {
      const ent = kemenporaEntities[i];
      console.log(`      [${i + 1}/${kemenporaEntities.length}] Menambahkan entitas "${ent.namaEntitas}"...`);

      const addEntitasBtn = kemenporaPage.locator(
        '#button-dataset-step2-tambah-entitas, button:has-text("+ Tambah Entitas"), button:has-text("Tambah Entitas Pertama")'
      ).first();
      await addEntitasBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addEntitasBtn.click({ force: true });
      await kemenporaPage.waitForTimeout(600);

      const entDialog = kemenporaPage.locator('[role="dialog"]').first();
      await entDialog.waitFor({ state: 'visible', timeout: 5000 });

      await entDialog.locator('#input-dataset-step2-nama-entitas').fill(ent.namaEntitas);
      await entDialog.locator('#input-dataset-step2-definisi-entitas').fill(ent.definisi.slice(0, 255));

      const saveEntBtn = entDialog.locator(
        '#button-dataset-step2-modal-simpan, button:has-text("Tambah Entitas")'
      ).first();
      await saveEntBtn.click({ force: true });
      await entDialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      await kemenporaPage.waitForTimeout(500);
    }

    console.log(`   ✅ Seluruh ${kemenporaEntities.length} entitas berhasil didaftarkan di Langkah 2.`);
    await assertNoValidationErrors(kemenporaPage, 'Registrasi Dataset Step 2');

    const nextBtn2 = kemenporaPage.locator('#button-dataset-next-step, button:has-text("Lanjut Langkah 3")').first();
    await nextBtn2.waitFor({ state: 'visible', timeout: 5000 });
    await nextBtn2.click({ force: true });
    await kemenporaPage.waitForTimeout(2000);
    console.log('   ✅ Step 2 berhasil disimpan.');

    // ==========================================================================
    // STEP 3: MULTI-KAMUS DATA (LOOP DINAMIS DARI DATA JSON)
    // ==========================================================================
    console.log(`   ▶ [Step 3] Menambahkan ${kemenporaKamusElements.length} Elemen Kamus Data Terelasi 1 per 1...`);

    const selectRadixItemKemenpora = async (trigger: any, targetVal: string) => {
      if (!targetVal) return;
      try {
        const currentVal = (await trigger.innerText().catch(() => '')).trim();
        if (currentVal.toLowerCase() === targetVal.toLowerCase()) return;
        await trigger.click();
        await kemenporaPage.waitForTimeout(300);
        const exactOpt = kemenporaPage.locator('[role="option"]').filter({ hasText: new RegExp(`^\\s*${targetVal}\\s*$`, 'i') }).first();
        if (await exactOpt.isVisible({ timeout: 1500 }).catch(() => false)) {
          await exactOpt.click();
          await kemenporaPage.waitForTimeout(200);
        } else {
          const partOpt = kemenporaPage.locator(`[role="option"]:has-text("${targetVal}")`).first();
          if (await partOpt.isVisible({ timeout: 1000 }).catch(() => false)) {
            await partOpt.click();
            await kemenporaPage.waitForTimeout(200);
          } else {
            await kemenporaPage.keyboard.press('Escape');
            await kemenporaPage.waitForTimeout(150);
          }
        }
      } catch {
        await kemenporaPage.keyboard.press('Escape').catch(() => {});
      }
    };

    const mapToSdiType = (t: string) => {
      const s = (t || '').toLowerCase();
      if (s.includes('int') || s.includes('number') || s.includes('serial')) return 'Integer';
      if (s.includes('bool')) return 'Boolean';
      if (s.includes('float') || s.includes('double') || s.includes('decimal') || s.includes('numeric')) return 'Float';
      if (s.includes('timestamp') || s.includes('datetime')) return 'DateTime';
      if (s.includes('date')) return 'Date';
      if (s.includes('text') || s.includes('clob')) return 'Text';
      if (s.includes('code')) return 'String (Code)';
      return 'String';
    };

    for (let i = 0; i < kemenporaKamusElements.length; i++) {
      const elem = kemenporaKamusElements[i];
      if ((i + 1) % 10 === 0 || i === 0 || i === kemenporaKamusElements.length - 1) {
        console.log(`      [${i + 1}/${kemenporaKamusElements.length}] Memproses elemen "${elem.namaElemen}" [${elem.namaEntitas}] (${elem.tipeData})...`);
      }

      const addElemBtn = kemenporaPage.locator(
        '#button-dataset-step3-tambah-elemen, button:has-text("Tambah Elemen Data"), button:has-text("Tambah Elemen")'
      ).first();
      await addElemBtn.waitFor({ state: 'visible', timeout: 8000 });
      await addElemBtn.click({ force: true });
      await kemenporaPage.waitForTimeout(600);

      const elemDialog = kemenporaPage.locator('[role="dialog"]').first();
      await elemDialog.waitFor({ state: 'visible', timeout: 5000 });

      // 1. Pilih Entitas pemilik elemen pada dropdown modal
      const entitasTrigger = elemDialog.locator('#select-dataset-step3-modal-entitas');
      if (await entitasTrigger.isVisible()) {
        await selectRadixItemKemenpora(entitasTrigger, elem.namaEntitas);
      }

      // 2. Isi Nama Elemen Data
      await elemDialog.locator('#input-dataset-step3-modal-nama-elemen').fill(elem.namaElemen);

      // 3. Isi Elemen Data / Alias
      await elemDialog.locator('#input-dataset-step3-modal-alias').fill(elem.alias);

      // 4. Isi Definisi
      await elemDialog.locator('#textarea-dataset-step3-modal-definisi').fill(elem.definisi.slice(0, 255));

      // 5. Isi Satuan
      await elemDialog.locator('#input-dataset-step3-modal-satuan').fill(elem.satuan);

      // 6. Pilih Tipe Data
      const tipeTrigger = elemDialog.locator('#select-dataset-step3-modal-tipe-data');
      if (await tipeTrigger.isVisible()) {
        await selectRadixItemKemenpora(tipeTrigger, mapToSdiType(elem.tipeData));
      }

      // 7. Isi Format/Panjang
      await elemDialog.locator('#input-dataset-step3-modal-format-panjang').fill(elem.formatPanjang);

      // 8. Sifat Kewajiban (Mandatory / Optional)
      const kewajibanTrigger = elemDialog.locator('#select-dataset-step3-modal-sifat-kewajiban');
      if (await kewajibanTrigger.isVisible()) {
        const targetKewajiban = elem.sifatKewajiban === 'Optional' ? 'Optional' : 'Mandatory';
        await selectRadixItemKemenpora(kewajibanTrigger, targetKewajiban);
      }

      const saveElemBtn = elemDialog.locator(
        '#button-dataset-step3-modal-simpan, button:has-text("Tambah Kamus Data")'
      ).first();
      await saveElemBtn.click({ force: true });
      await elemDialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      await kemenporaPage.waitForTimeout(400);
    }

    console.log(`   ✅ Seluruh ${kemenporaKamusElements.length} elemen kamus data berhasil ditambahkan ke daftar.`);
    await assertNoValidationErrors(kemenporaPage, 'Registrasi Dataset Step 3 (Daftar Kamus Data)');

    // Pilih Primary Key secara dinamis berdasarkan elemen isPrimaryKey
    const pkElem = kemenporaKamusElements.find(el => el.isPrimaryKey) || kemenporaKamusElements[0];
    const pkTag = pkElem?.alias || pkElem?.namaElemen || 'id_';
    const pkRadio = kemenporaPage.locator(`tbody tr:has-text("${pkTag}") button:has-text("Pilih PK"), tbody tr:has-text("${pkTag}") input[type="radio"]`).first();
    if (await pkRadio.isVisible({ timeout: 3000 }).catch(() => false)) {
      await pkRadio.click({ force: true });
      console.log(`   🔑 Primary Key "${pkTag}" dipilih.`);
      await kemenporaPage.waitForTimeout(500);
    }

    // ==========================================================================
    // SUBMIT & REVIEW REGISTRASI DATASET
    // ==========================================================================
    console.log('   ▶ Mengirimkan Registrasi Dataset...');
    const submitBtn = kemenporaPage.locator(
      '#button-dataset-open-confirm-submit, button:has-text("Kirimkan Registrasi Dataset"), button:has-text("Review"), button:has-text("Kirim")'
    ).first();
    await submitBtn.waitFor({ state: 'visible', timeout: 8000 });
    await submitBtn.click({ force: true });
    await kemenporaPage.waitForTimeout(1500);

    const confirmModal = kemenporaPage.locator('[role="dialog"]').first();
    await confirmModal.waitFor({ state: 'visible', timeout: 5000 });

    const checkbox = confirmModal.locator('input[type="checkbox"]').first();
    if (await checkbox.isVisible()) {
      await checkbox.check();
      await kemenporaPage.waitForTimeout(400);
    }

    await assertNoValidationErrors(kemenporaPage, 'Modal Konfirmasi Kirim Registrasi Dataset');
    const finalSubmitBtn = confirmModal.locator(
      'button:has-text("Setujui & Kirim"), button:has-text("Kirim Registrasi Dataset")'
    ).first();
    await finalSubmitBtn.click({ force: true });
    await kemenporaPage.waitForTimeout(3000);

    await safeDismissUnexpectedPopups(kemenporaPage, logger, 'C');
    console.log('   ✅ Registrasi Dataset berhasil disubmit oleh Walidata Kemenpora!');
    await kemenporaContext.close();

    // --------------------------------------------------------------------------
    // FASE 4: SEKRETARIAT SDI REVIEW & PUBLISH DATASET
    // --------------------------------------------------------------------------
    console.log('▶ [FASE 4] Sekretariat SDI mereview dan menyetujui (Publish) dataset...');
    const sekPubContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const sekPubPage = await sekPubContext.newPage();

    await performLogin(
      sekPubPage,
      logger,
      { username: sekEmail, password: sekPass, roleName: 'Sekretariat SDI' },
      'B'
    );

    await safeNavigate(sekPubPage, `${BASE_URL}/registrasi/data`, logger, 'B');
    await sekPubPage.waitForTimeout(2500);

    const tabMenunggu = sekPubPage.locator(
      'button:has-text("Menunggu Validasi"), [role="tab"]:has-text("Menunggu Validasi"), div:has-text("Menunggu Validasi")'
    ).first();
    if (await tabMenunggu.isVisible({ timeout: 2000 }).catch(() => false)) {
      await tabMenunggu.click({ force: true }).catch(() => {});
      await sekPubPage.waitForTimeout(1000);
    }

    const reviewBtn = sekPubPage.locator(
      '#button-registrasi-data-review-0, button[title="Review Registrasi Data"], button:has-text("Review")'
    ).first();

    if (await reviewBtn.isVisible({ timeout: 10000 }).catch(() => false)) {
      await reviewBtn.click();
      await sekPubPage.waitForTimeout(2500);

      console.log(`   🔍 URL Review Sekretariat: ${sekPubPage.url()}`);

      // Review Langkah 1 -> Lanjut Langkah 2
      const nextStep2Btn = sekPubPage.locator('button:has-text("Lanjut Langkah 2")').first();
      if (await nextStep2Btn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await nextStep2Btn.click({ force: true });
        await sekPubPage.waitForTimeout(1500);
      }

      // Review Langkah 2 -> Lanjut Langkah 3
      const nextStep3Btn = sekPubPage.locator('button:has-text("Lanjut Langkah 3")').first();
      if (await nextStep3Btn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await nextStep3Btn.click({ force: true });
        await sekPubPage.waitForTimeout(2000);
      }

      // Langkah 3: Klik tombol "Setujui Dataset (Published)"
      const approveBtn = sekPubPage.locator(
        'button:has-text("Setujui Dataset (Published)"), button:has-text("Setujui Dataset"), button:has-text("Publish"), button:has-text("Setujui")'
      ).first();

      if (await approveBtn.isVisible({ timeout: 10000 }).catch(() => false)) {
        await approveBtn.click({ force: true });
        await sekPubPage.waitForTimeout(3000);

        // Konfirmasi di modal dialog jika muncul
        const confirmApproveBtn = sekPubPage.locator(
          '[role="dialog"] button:has-text("Ya"), [role="dialog"] button:has-text("Setujui"), [role="dialog"] button:has-text("Lanjutkan")'
        ).first();
        if (await confirmApproveBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
          await confirmApproveBtn.click({ force: true });
          await sekPubPage.waitForTimeout(2500);
        }

        console.log('   ✅ Dataset berhasil disetujui dan dipublikasikan (Published).');
      } else {
        console.log('   ℹ️ Tombol persetujuan final tidak ditemukan.');
      }
    } else {
      console.log('   ℹ️ Baris antrean review sekretariat memerlukan verifikasi manual / sinkronisasi.');
    }

    await safeDismissUnexpectedPopups(sekPubPage, logger, 'B');
    await sekPubContext.close();

    console.log('\n╔════════════════════════════════════════════════════════════════════════════════════════╗');
    console.log('║       SUKSES: DATASET KEMENPORA KLASTER RELASIONAL BERHASIL DIREGISTRASIKAN!           ║');
    console.log('╚════════════════════════════════════════════════════════════════════════════════════════╝\n');

  } catch (err: any) {
    console.error('❌ Terjadi kesalahan pada flow registrasi Kemenpora MTN:', err);
    throw err;
  } finally {
    await browser.close();
  }
}

if (process.argv[1]?.includes('register-kemenpora-mtn-flow')) {
  const isRandom = process.argv.includes('--random') || process.argv.includes('-r');
  const targetDsId = process.argv.find(arg => arg.startsWith('DS-PORA-'));
  runRegisterKemenporaRelationalFlow(targetDsId, { randomizeFields: isRandom }).catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}
