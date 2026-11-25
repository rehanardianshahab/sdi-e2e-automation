import { chromium } from 'playwright';
import { performLogin } from '../src/pages/auth.page.js';
import { StepLogger } from '../src/utils/step-logger.js';
import * as fs from 'fs';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    console.log('1. Login Walidata Kemenpora...');
    const dummyLogger = new StepLogger(['AUTH', 'C'], 'Inspect');
    await performLogin(page, dummyLogger, {
      username: 'exchange.kemenpora@test.kemenpora.go.id',
      password: '123456789',
      roleName: 'Walidata Kemenpora'
    }, 'C');

    console.log('2. Buka halaman registrasi data...');
    await page.goto('https://fe-staging.data.go.id/registrasi/data', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);

    const regBtn = page.locator('button[title="Registrasikan Data"], #button-registrasi-data-registrasikan-0').first();
    const hasRegBtn = await regBtn.isVisible({ timeout: 5000 }).catch(() => false);
    if (!hasRegBtn) {
      console.log('Tidak ada tombol Registrasikan Data di daftar registrasi data Kemenpora!');
      const bodyText = await page.innerText('body');
      console.log('Teks halaman:', bodyText.slice(0, 500));
      return;
    }

    console.log('3. Klik Registrasikan Data...');
    await regBtn.click();
    await page.waitForTimeout(3000);

    console.log('4. Lewati Step 1...');
    const next1 = page.locator('#button-dataset-next-step').first();
    await next1.click();
    await page.waitForTimeout(2000);

    console.log('5. Tambah Entitas di Step 2...');
    const addEnt = page.locator('#button-dataset-step2-tambah-entitas, button:has-text("Tambah Entitas")').first();
    await addEnt.click();
    await page.waitForTimeout(1000);

    const entDialog = page.locator('[role="dialog"]').first();
    await entDialog.locator('input').first().fill('Olahragawan');
    await entDialog.locator('textarea').first().fill('Definisi olahragawan');
    const saveEnt = entDialog.locator('button:has-text("Tambah"), button:has-text("Simpan")').first();
    await saveEnt.click();
    await page.waitForTimeout(1500);

    console.log('6. Lanjut ke Step 3...');
    const next2 = page.locator('#button-dataset-next-step, button:has-text("Lanjut Langkah 3")').first();
    await next2.click();
    await page.waitForTimeout(2500);

    console.log('7. Inspeksi Tombol-tombol di Step 3:');
    const buttons = await page.locator('button').allInnerTexts();
    console.log('Semua Button di Step 3:', buttons);

    // Cek tombol Pilih Kamus Data dan Tambah Elemen Data
    const btnPilihKamus = page.locator('button:has-text("Pilih Kamus Data")').first();
    console.log('Ada Pilih Kamus Data?', await btnPilihKamus.isVisible());

    const btnTambahElemen = page.locator('button:has-text("Tambah Elemen Data"), button:has-text("Tambah Elemen"), #button-dataset-step3-tambah-elemen').first();
    console.log('Ada Tambah Elemen?', await btnTambahElemen.isVisible());

    // Coba klik Tambah Elemen
    await btnTambahElemen.click();
    await page.waitForTimeout(1500);

    const dialog = page.locator('[role="dialog"]').first();
    const isDialogVis = await dialog.isVisible();
    console.log('Dialog Tambah Elemen Muncul?', isDialogVis);
    // Coba isi form di dalam dialog dan klik simpan
    console.log('8. Mengisi Form di dalam modal Tambah Kamus Data...');
    await dialog.locator('#input-dataset-step3-modal-nama-elemen').fill('Nama Lengkap Olahragawan');
    await dialog.locator('#input-dataset-step3-modal-alias').fill('nama_lengkap');
    await dialog.locator('#textarea-dataset-step3-modal-definisi').fill('Nama lengkap olahragawan sesuai KTP');
    await dialog.locator('#input-dataset-step3-modal-satuan').fill('-');
    await dialog.locator('#input-dataset-step3-modal-format-panjang').fill('VARCHAR(100)');

    console.log('9. Klik tombol simpan modal (Tambah Kamus Data)...');
    const saveBtn = dialog.locator('#button-dataset-step3-modal-simpan').first();
    console.log('Teks tombol simpan:', await saveBtn.innerText());
    await saveBtn.click();
    await page.waitForTimeout(2000);

    const isDialogStillOpen = await dialog.isVisible();
    console.log('Apakah dialog masih terbuka?', isDialogStillOpen);

    // Cek tabel di Step 3
    const tableRows = await page.locator('tbody tr').allInnerTexts();
    console.log('Baris di tabel kamus data:', tableRows);

    await page.screenshot({ path: 'reports/after-save-kamus-data.png' });
  } catch (err: any) {
    console.error('Error saat inspeksi:', err.message);
  } finally {
    await browser.close();
    console.log('Selesai inspeksi.');
  }
}

run();
