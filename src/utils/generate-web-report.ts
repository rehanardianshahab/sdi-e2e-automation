import * as fs from 'fs';
import * as path from 'path';
import { listRecentRuns, renderHtmlReport, RunReportPayload } from './report-suite.js';

/**
 * Membangun ulang `reports/dashboard.html` secara dinamis berdasarkan hasil run terbaru
 * di `reports/runs/<runId>/report.json`.
 */
export function generateWebDashboardReport(): string | undefined {
  const reportsRoot = path.join(process.cwd(), 'reports');
  fs.mkdirSync(reportsRoot, { recursive: true });

  const recent = listRecentRuns(15);
  if (recent.length === 0) {
    console.log('⚠️  Belum ada file report.json di reports/runs/. Jalankan salah satu skenario automasi terlebih dahulu.');
    return undefined;
  }

  const latest = recent[0];
  const payload = JSON.parse(fs.readFileSync(latest.jsonPath, 'utf-8')) as RunReportPayload;
  const recentWithRel = recent.map((r) => ({
    ...r,
    relHtml: path.relative(reportsRoot, r.htmlPath).split(path.sep).join('/')
  }));

  const dashboardPath = path.join(reportsRoot, 'dashboard.html');
  fs.writeFileSync(dashboardPath, renderHtmlReport(payload, reportsRoot, recentWithRel), 'utf-8');
  console.log(`✅ Dashboard Web Report dinamis berhasil dibuat: ${dashboardPath}`);
  console.log(`   └─ Sumber data terbaru: ${latest.jsonPath} (${latest.passed}/${latest.total} PASS)`);
  return dashboardPath;
}

if (process.argv[1] && process.argv[1].includes('generate-web-report')) {
  generateWebDashboardReport();
}
