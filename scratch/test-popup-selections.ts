import { chromium } from 'playwright';
import { performLogin } from '../src/pages/auth.page.js';
import { StepLogger } from '../src/utils/step-logger.js';

async function testPopupSelections() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    const dummyLogger = new StepLogger(['AUTH', 'C'], 'TestPopupSelections');
    await performLogin(page, dummyLogger, {
      username: 'exchange.kemenpora@test.kemenpora.go.id',
      password: '123456789',
      roleName: 'Walidata Kemenpora'
    }, 'C');

    await page.goto('https://fe-staging.data.go.id/registrasi/data');
    await page.waitForTimeout(2500);

    const regBtn = page.locator('button[title="Registrasikan Data"], #button-registrasi-data-registrasikan-0').first();
    await regBtn.click();
    await page.waitForTimeout(2000);

    // Step 1: Lanjut
    await page.locator('#button-dataset-next-step').first().click();
    await page.waitForTimeout(1500);

    // Step 2: Tambah 2 entitas
    for (const ent of ['olahragawan', 'pelatnas_atlet']) {
      await page.locator('#button-dataset-step2-tambah-entitas, button:has-text("+ Tambah Entitas"), button:has-text("Tambah Entitas Pertama")').first().click();
      await page.waitForTimeout(500);
      const entDialog = page.locator('[role="dialog"]').first();
      await entDialog.locator('#input-dataset-step2-nama-entitas').fill(ent);
      await entDialog.locator('#input-dataset-step2-definisi-entitas').fill('Definisi ' + ent);
      await entDialog.locator('#button-dataset-step2-modal-simpan').first().click();
      await entDialog.waitFor({ state: 'hidden', timeout: 5000 });
      await page.waitForTimeout(500);
    }

    // Step 2 Lanjut ke Step 3
    await page.locator('#button-dataset-next-step, button:has-text("Lanjut Langkah 3")').first().click();
    await page.waitForTimeout(2000);

    console.log('--- SUDAH DI STEP 3 ---');

    // Buka popup Tambah Elemen Data
    const addElemBtn = page.locator('#button-dataset-step3-tambah-elemen, button:has-text("Tambah Elemen Data")').first();
    await addElemBtn.click();
    await page.waitForTimeout(1000);

    const dialog = page.locator('[role="dialog"]').first();
    await dialog.waitFor({ state: 'visible', timeout: 5000 });
    console.log('Dialog popup terbuka');

    // 1. Coba klik dan pilih Entitas Terkait
    console.log('--- TEST PILIH ENTITAS DI POPUP ---');
    const entitasSelect = dialog.locator('#select-dataset-step3-modal-entitas');
    console.log('Nilai awal Entitas:', (await entitasSelect.innerText()).trim());
    await entitasSelect.click();
    await page.waitForTimeout(500);

    // Cek dropdown menu yang muncul
    const optLocator = page.locator('[role="option"], [data-radix-collection-item]');
    const optTexts = await optLocator.allInnerTexts();
    console.log('Opsi entitas yang tersedia:', optTexts);

    // Pilih pelatnas_atlet
    const optTarget = page.locator('[role="option"]:has-text("pelatnas_atlet")').first();
    if (await optTarget.isVisible()) {
      await optTarget.click();
      await page.waitForTimeout(500);
      console.log('Nilai entitas setelah dipilih:', (await entitasSelect.innerText()).trim());
    } else {
      console.log('Option pelatnas_atlet TIDAK VISIBLE!');
    }

    // 2. Coba klik dan pilih Tipe Data
    console.log('--- TEST PILIH TIPE DATA DI POPUP ---');
    const tipeDataSelect = dialog.locator('#select-dataset-step3-modal-tipe-data');
    if (await tipeDataSelect.isVisible()) {
      console.log('Nilai awal Tipe Data:', (await tipeDataSelect.innerText()).trim());
      await tipeDataSelect.click();
      await page.waitForTimeout(500);

      const tipeOpts = await page.locator('[role="option"], [data-radix-collection-item]').allInnerTexts();
      console.log('Opsi tipe data yang tersedia:', tipeOpts);

      // Pilih integer atau numeric jika ada
      const optTipe = page.locator('[role="option"]:has-text("Integer"), [role="option"]:has-text("Number")').first();
      if (await optTipe.isVisible()) {
        await optTipe.click();
        await page.waitForTimeout(500);
        console.log('Nilai tipe data setelah dipilih:', (await tipeDataSelect.innerText()).trim());
      }
    }

    // 3. Coba klik dan pilih Sifat Kewajiban
    console.log('--- TEST PILIH SIFAT KEWAJIBAN DI POPUP ---');
    const kewajibanSelect = dialog.locator('#select-dataset-step3-modal-sifat-kewajiban');
    if (await kewajibanSelect.isVisible()) {
      console.log('Nilai awal Sifat Kewajiban:', (await kewajibanSelect.innerText()).trim());
      await kewajibanSelect.click();
      await page.waitForTimeout(500);

      const kewajibanOpts = await page.locator('[role="option"], [data-radix-collection-item]').allInnerTexts();
      console.log('Opsi kewajiban yang tersedia:', kewajibanOpts);

      const optKewajiban = page.locator('[role="option"]:has-text("Optional")').first();
      if (await optKewajiban.isVisible()) {
        await optKewajiban.click();
        await page.waitForTimeout(500);
        console.log('Nilai kewajiban setelah dipilih:', (await kewajibanSelect.innerText()).trim());
      }
    }

    // 4. Isi field teks
    await dialog.locator('#input-dataset-step3-modal-nama-elemen').fill('ID Pelatnas Atlet');
    await dialog.locator('#input-dataset-step3-modal-alias').fill('id_pelatnas');
    await dialog.locator('#textarea-dataset-step3-modal-definisi').fill('Identitas unik data pelatnas');
    await dialog.locator('#input-dataset-step3-modal-satuan').fill('-');
    await dialog.locator('#input-dataset-step3-modal-format-panjang').fill('BIGINT');

    // 5. Simpan
    console.log('--- TEST SIMPAN POPUP ---');
    const saveBtn = dialog.locator('#button-dataset-step3-modal-simpan').first();
    await saveBtn.click();
    await page.waitForTimeout(1500);

    const isDialogClosed = !(await dialog.isVisible());
    console.log('Apakah dialog tertutup sukses?', isDialogClosed);

    const rows = await page.locator('tbody tr').allInnerTexts();
    console.log('Isi tabel kamus data di halaman:', rows);

    await page.screenshot({ path: 'reports/test-popup-success.png' });

  } catch (err: any) {
    console.error('Error saat testPopupSelections:', err.message);
  } finally {
    await browser.close();
  }
}

testPopupSelections();

