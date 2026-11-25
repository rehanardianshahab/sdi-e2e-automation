import { chromium } from 'playwright';
import { performLogin } from '../src/pages/auth.page.js';
import { StepLogger } from '../src/utils/step-logger.js';
import { kemenporaMtnDatasetsJson } from '../src/generators/kemenpora-mtn-data.js';

async function testMultipleEntities() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    const dummyLogger = new StepLogger(['AUTH', 'C'], 'InspectStep2Multiple');
    await performLogin(page, dummyLogger, {
      username: 'exchange.kemenpora@test.kemenpora.go.id',
      password: '123456789',
      roleName: 'Walidata Kemenpora'
    }, 'C');

    await page.goto('https://fe-staging.data.go.id/registrasi/data');
    await page.waitForTimeout(2500);

    const regBtn = page.locator('button[title="Registrasikan Data"], #button-registrasi-data-registrasikan-0').first();
    await regBtn.waitFor({ state: 'visible', timeout: 10000 });
    await regBtn.click();
    await page.waitForTimeout(2000);

    // Step 1 Lanjut
    await page.locator('#button-dataset-next-step').first().click();
    await page.waitForTimeout(2000);

    // Step 2: Coba masukkan 3 entitas pertama dari MTN
    const entities = kemenporaMtnDatasetsJson['DS-PORA-001'].step2Entitas.slice(0, 5);
    console.log(`Mencoba menambahkan ${entities.length} entitas...`);

    for (let i = 0; i < entities.length; i++) {
      const ent = entities[i];
      console.log(`[${i+1}/${entities.length}] Menambahkan entitas: "${ent.namaEntitas}"...`);

      const addBtn = page.locator('#button-dataset-step2-tambah-entitas, button:has-text("+ Tambah Entitas"), button:has-text("Tambah Entitas Pertama")').first();
      await addBtn.waitFor({ state: 'visible', timeout: 5000 });
      await addBtn.click({ force: true });
      await page.waitForTimeout(600);

      const dialog = page.locator('[role="dialog"]').first();
      await dialog.waitFor({ state: 'visible', timeout: 4000 });

      await dialog.locator('#input-dataset-step2-nama-entitas').fill(ent.namaEntitas);
      await dialog.locator('#input-dataset-step2-definisi-entitas').fill(ent.definisi);

      const saveBtn = dialog.locator('#button-dataset-step2-modal-simpan').first();
      await saveBtn.click({ force: true });

      // Tunggu dialog tertutup
      await dialog.waitFor({ state: 'hidden', timeout: 5000 });
      console.log(`   ✅ Entitas "${ent.namaEntitas}" berhasil disimpan.`);
      await page.waitForTimeout(500);
    }

    console.log('Semua entitas berhasil disimpan! Coba klik Lanjut Langkah 3...');
    const nextBtn2 = page.locator('#button-dataset-next-step, button:has-text("Lanjut Langkah 3")').first();
    await nextBtn2.click();
    await page.waitForTimeout(2000);

    console.log('Sekarang di URL:', page.url());
    const step3Text = await page.innerText('body');
    const atStep3 = step3Text.includes('Langkah 3') || step3Text.includes('Kamus Data');
    console.log('Apakah berhasil sampai ke Langkah 3?', atStep3);

  } catch (err: any) {
    console.error('Error saat testMultipleEntities:', err.message);
  } finally {
    await browser.close();
  }
}

testMultipleEntities();

