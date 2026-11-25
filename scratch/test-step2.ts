import { chromium } from 'playwright';
import { performLogin } from '../src/pages/auth.page.js';
import { StepLogger } from '../src/utils/step-logger.js';
import * as fs from 'fs';

async function testStep2() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    const dummyLogger = new StepLogger(['AUTH', 'C'], 'InspectStep2');
    await performLogin(page, dummyLogger, {
      username: 'exchange.kemenpora@test.kemenpora.go.id',
      password: '123456789',
      roleName: 'Walidata Kemenpora'
    }, 'C');

    await page.goto('https://fe-staging.data.go.id/registrasi/data');
    await page.waitForTimeout(3000);

    const regBtn = page.locator('button[title="Registrasikan Data"], #button-registrasi-data-registrasikan-0').first();
    await regBtn.waitFor({ state: 'visible', timeout: 10000 });
    await regBtn.click();
    await page.waitForTimeout(2000);

    // Di Step 1: Lanjut
    console.log('--- DI STEP 1 ---');
    const next1 = page.locator('#button-dataset-next-step').first();
    await next1.click();
    await page.waitForTimeout(2000);

    console.log('--- DI STEP 2 ---');
    await page.screenshot({ path: 'reports/inspect-step2-live.png' });

    // Cek semua elemen di Step 2
    const step2Html = await page.locator('main, [class*="container"], body').first().innerHTML();
    fs.writeFileSync('reports/step2-page-live.html', step2Html.slice(0, 10000));

    // Coba klik Tambah Entitas
    const addEntitasBtn = page.locator('#button-dataset-step2-tambah-entitas, button:has-text("Tambah Entitas")').first();
    console.log('Tombol Tambah Entitas terlihat?', await addEntitasBtn.isVisible());
    await addEntitasBtn.click();
    await page.waitForTimeout(1000);

    const dialog = page.locator('[role="dialog"]').first();
    console.log('Modal Entitas terlihat?', await dialog.isVisible());
    if (await dialog.isVisible()) {
      const modalHtml = await dialog.innerHTML();
      fs.writeFileSync('reports/modal-step2-content.html', modalHtml);
      console.log('Modal HTML tersimpan ke reports/modal-step2-content.html');

      // Coba isi entitas dengan data dari MTN
      const inputNama = dialog.locator('#input-dataset-step2-nama-entitas, input').first();
      const inputDef = dialog.locator('#input-dataset-step2-definisi-entitas, textarea').first();
      console.log('Input nama entitas visible?', await inputNama.isVisible(), 'id:', await inputNama.getAttribute('id'));
      console.log('Input definisi entitas visible?', await inputDef.isVisible(), 'id:', await inputDef.getAttribute('id'));

      await inputNama.fill('olahragawan');
      await inputDef.fill('Tabel untuk menyimpan data olahragawan');

      // Cek tombol simpan modal
      const buttons = await dialog.locator('button').allInnerTexts();
      console.log('Tombol-tombol di dalam modal entitas:', buttons);

      const saveBtn = dialog.locator('#button-dataset-step2-modal-simpan, button:has-text("Tambah"), button:has-text("Simpan")').first();
      console.log('Tombol simpan entitas visible?', await saveBtn.isVisible(), 'text:', await saveBtn.innerText());
      await saveBtn.click();
      await page.waitForTimeout(1500);

      console.log('Apakah modal masih terbuka?', await dialog.isVisible());
      await page.screenshot({ path: 'reports/after-save-entitas-1.png' });

      // Cek daftar entitas di halaman
      const entitasRows = await page.locator('tbody tr, [class*="card"], [class*="list"]').allInnerTexts();
      console.log('Baris / card setelah simpan entitas:', entitasRows.slice(0, 5));
    }
  } catch (err: any) {
    console.error('Error testStep2:', err);
  } finally {
    await browser.close();
    console.log('Selesai testStep2.');
  }
}

testStep2();

