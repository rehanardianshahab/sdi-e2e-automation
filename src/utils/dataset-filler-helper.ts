import { Page } from 'playwright';
import { KemenporaEntity, KemenporaKamusElement } from '../generators/kemenpora-mtn-data.js';
import { assertNoValidationErrors } from './page-error-guard.js';
import { StepLogger, ModuleCode } from './step-logger.js';

/**
 * Helper untuk memilih item dropdown Radix UI secara aman dan presisi
 */
export async function selectRadixItem(page: Page, trigger: any, targetVal: string) {
  if (!targetVal) return;
  try {
    const currentVal = (await trigger.innerText().catch(() => '')).trim();
    if (currentVal.toLowerCase() === targetVal.toLowerCase()) return;
    await trigger.click();
    await page.waitForTimeout(300);
    const exactOpt = page.locator('[role="option"]').filter({ hasText: new RegExp(`^\\s*${targetVal}\\s*$`, 'i') }).first();
    if (await exactOpt.isVisible({ timeout: 1500 }).catch(() => false)) {
      await exactOpt.click();
      await page.waitForTimeout(200);
    } else {
      const partOpt = page.locator(`[role="option"]:has-text("${targetVal}")`).first();
      if (await partOpt.isVisible({ timeout: 1000 }).catch(() => false)) {
        await partOpt.click();
        await page.waitForTimeout(200);
      } else {
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);
      }
    }
  } catch {
    await page.keyboard.press('Escape').catch(() => {});
  }
}

/**
 * Memetakan tipe data CSV ke tipe data select SDI
 */
export function mapToSdiType(t: string): string {
  const s = String(t || '').toLowerCase();
  if (s.includes('int') || s.includes('number') || s.includes('serial')) return 'Integer';
  if (s.includes('bool')) return 'Boolean';
  if (s.includes('float') || s.includes('double') || s.includes('decimal') || s.includes('numeric')) return 'Float';
  if (s.includes('timestamp') || s.includes('datetime')) return 'DateTime';
  if (s.includes('date')) return 'Date';
  if (s.includes('text') || s.includes('clob')) return 'Text';
  if (s.includes('code')) return 'String (Code)';
  return 'String';
}

/**
 * Mengisi Step 2 (Entitas Data) dan Step 3 (Kamus Data) secara dinamis & relasional
 * berdasarkan data CSV MTN Kemenpora
 */
export async function fillDatasetStep2And3(
  page: Page,
  entitasList: KemenporaEntity[] | any[],
  kamusList: KemenporaKamusElement[] | any[],
  logger?: StepLogger,
  mod: ModuleCode = 'C'
) {
  const safeEntities = entitasList && entitasList.length > 0
    ? entitasList
    : [{ namaEntitas: 'olahragawan', definisi: 'Tabel untuk menyimpan data olahragawan' }];

  // --------------------------------------------------------------------------
  // STEP 2: ENTITAS / STRUKTUR DATA (Loop dinamis entitas dari CSV)
  // --------------------------------------------------------------------------
  for (let i = 0; i < safeEntities.length; i++) {
    const ent = safeEntities[i];
    const entNameVal = String(ent.namaEntitas || ent.nama_entitas || ent.nama || 'olahragawan');
    const entDefVal = String(ent.definisi || ent.deskripsi || `Tabel untuk menyimpan data ${entNameVal}`).slice(0, 255);

    const addEntitasBtn = page.locator(
      '#button-dataset-step2-tambah-entitas, button:has-text("+ Tambah Entitas"), button:has-text("Tambah Entitas Pertama"), button:has-text("Tambah Entitas")'
    ).first();
    if (await addEntitasBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await addEntitasBtn.click({ force: true });
      const dialog = page.locator('[role="dialog"]').first();
      if (await dialog.isVisible({ timeout: 4000 }).catch(() => false)) {
        const entName = dialog.locator('#input-dataset-step2-nama-entitas, input').first();
        if (await entName.isVisible()) {
          await entName.fill(entNameVal);
        }
        const entDesc = dialog.locator('#input-dataset-step2-definisi-entitas, textarea').first();
        if (await entDesc.isVisible()) {
          await entDesc.fill(entDefVal);
        }

        const saveBtn = dialog.locator(
          '#button-dataset-step2-modal-simpan, button:has-text("Tambah Entitas"), button:has-text("Simpan")'
        ).first();
        if (await saveBtn.isVisible()) await saveBtn.click({ force: true });
        await dialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(400);
      }
    }
  }

  // Verifikasi tidak ada error validasi di daftar entitas Step 2
  await assertNoValidationErrors(page, 'Registrasi Dataset Step 2 (Daftar Entitas)');

  // Navigasi ke Langkah 3
  const nextBtn2 = page.locator('#button-dataset-next-step, button:has-text("Lanjut Langkah 3"), button:has-text("Lanjut")').first();
  if (await nextBtn2.isVisible({ timeout: 3000 }).catch(() => false)) {
    await nextBtn2.click({ force: true });
    await page.waitForTimeout(2000);
  }

  // --------------------------------------------------------------------------
  // STEP 3: KAMUS DATA / ELEMEN (Loop dinamis kamus data dari CSV terikat entitas)
  // --------------------------------------------------------------------------
  const safeKamus = kamusList && kamusList.length > 0
    ? kamusList
    : [{
        namaElemen: 'id_olahragawan',
        namaEntitas: safeEntities[0]?.namaEntitas || 'olahragawan',
        alias: 'id_olahragawan',
        definisi: 'ID unik data talenta',
        tipeData: 'varchar',
        formatPanjang: 'VARCHAR(50)',
        satuan: '-',
        sifatKewajiban: 'Optional',
        isPrimaryKey: true,
        idStandar: '-',
        aturanValidasi: 'Opsional'
      }];

  for (let i = 0; i < safeKamus.length; i++) {
    const elem = safeKamus[i];
    const matchedEntity = safeEntities.find(
      (e: any) => (elem.idData && e.idData === elem.idData) || (elem.namaEntitas && e.namaEntitas === elem.namaEntitas)
    );
    const namaElemenVal = String(elem.namaElemen || elem.nama_elemen || elem.nama || elem.alias || 'id_elemen');
    const aliasVal = String(elem.alias || elem.aliasElemen || elem.namaElemen || namaElemenVal).trim();
    const entitasVal = String(
      matchedEntity?.namaEntitas || matchedEntity?.nama_entitas || matchedEntity?.nama ||
      elem.namaEntitas || elem.nama_entitas || elem.entitas || safeEntities[0]?.namaEntitas || 'olahragawan'
    );
    const defVal = String(elem.definisi || elem.deskripsi || `Definisi atribut ${namaElemenVal}`).slice(0, 255);
    const satuanVal = String(elem.satuan || '-');
    const formatVal = String(elem.formatPanjang || elem.format_panjang || elem.format || 'VARCHAR(255)');

    const addElemBtn = page.locator(
      '#button-dataset-step3-tambah-elemen, button:has-text("Tambah Elemen Data"), button:has-text("Tambah Elemen")'
    ).first();
    if (await addElemBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await addElemBtn.click({ force: true });
      const dialog = page.locator('[role="dialog"]').first();
      if (await dialog.isVisible({ timeout: 4000 }).catch(() => false)) {
        // 1. Pilih Entitas Terkait
        const entitasTrigger = dialog.locator('#select-dataset-step3-modal-entitas');
        if (await entitasTrigger.isVisible()) {
          await selectRadixItem(page, entitasTrigger, entitasVal);
        }

        // 2. Isi Nama Elemen Data
        const inputNama = dialog.locator('#input-dataset-step3-modal-nama-elemen, input').first();
        if (await inputNama.isVisible()) await inputNama.fill(namaElemenVal);

        // 3. Isi Elemen Data / Alias
        const inputAlias = dialog.locator('#input-dataset-step3-modal-alias');
        if (await inputAlias.isVisible()) await inputAlias.fill(aliasVal);

        // 4. Isi Definisi
        const inputDef = dialog.locator('#textarea-dataset-step3-modal-definisi, textarea').first();
        if (await inputDef.isVisible()) await inputDef.fill(defVal);

        // 5. Isi Satuan
        const inputSatuan = dialog.locator('#input-dataset-step3-modal-satuan');
        if (await inputSatuan.isVisible()) await inputSatuan.fill(satuanVal);

        // 6. Pilih Tipe Data
        const tipeTrigger = dialog.locator('#select-dataset-step3-modal-tipe-data');
        if (await tipeTrigger.isVisible()) {
          await selectRadixItem(page, tipeTrigger, mapToSdiType(elem.tipeData));
        }

        // 7. Isi Format / Panjang
        const inputFormat = dialog.locator('#input-dataset-step3-modal-format-panjang');
        if (await inputFormat.isVisible()) await inputFormat.fill(formatVal);

        // 8. Pilih Sifat Kewajiban
        const kewajibanTrigger = dialog.locator('#select-dataset-step3-modal-sifat-kewajiban');
        if (await kewajibanTrigger.isVisible()) {
          const targetKewajiban = elem.sifatKewajiban === 'Optional' ? 'Optional' : 'Mandatory';
          await selectRadixItem(page, kewajibanTrigger, targetKewajiban);
        }

        // 9. Simpan Elemen Kamus Data
        const saveBtn = dialog.locator(
          '#button-dataset-step3-modal-simpan, button:has-text("Tambah Kamus Data"), button:has-text("Simpan")'
        ).first();
        if (await saveBtn.isVisible()) await saveBtn.click({ force: true });
        await dialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(400);
      }
    }
  }

  // Set Primary Key untuk elemen dengan isPrimaryKey = true
  const pkElem = safeKamus.find((el: any) => el.isPrimaryKey) || safeKamus[0];
  if (pkElem) {
    const pkKey = String(pkElem.alias || pkElem.namaElemen || 'id_');
    const pkRow = page.locator('tbody tr').filter({ hasText: pkKey }).first();
    const pkBtn = pkRow.locator('button:has-text("Pilih PK"), input[type="radio"]').first();
    if (await pkBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await pkBtn.click({ force: true }).catch(() => {});
      await page.waitForTimeout(300);
    }
  }

  // Verifikasi tidak ada error validasi di daftar kamus data Step 3
  await assertNoValidationErrors(page, 'Registrasi Dataset Step 3 (Daftar Kamus Data)');
}

