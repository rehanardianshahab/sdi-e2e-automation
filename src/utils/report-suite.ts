import * as fs from 'fs';
import * as path from 'path';
import { ACCOUNTS, BASE_URL } from '../config/env.js';
import { StepLogger } from './step-logger.js';
import { exportReportToWord, WordReportData } from './word-report-exporter.js';

export interface CheckpointRecord {
  stepNo: number;
  checkpointName: string;
  role: string;
  url: string;
  status: 'SUCCESS' | 'FAILED';
  durationMs: number;
  details: string;
  screenshotPath?: string;
}

export interface RunReportPayload {
  runId: string;
  caseKey: string;
  caseTitle: string;
  baseUrl: string;
  executionDate: string;
  executionTime: string;
  totalDurationMs: number;
  passedCount: number;
  failedCount: number;
  accounts: {
    pemohon: { instansi: string; email: string };
    penyedia: { instansi: string; email: string };
    sekretariat: { instansi: string; email: string };
  };
  checkpoints: CheckpointRecord[];
  detailedStepsCount: number;
}

export interface RunReportContext {
  runId: string;
  caseKey: string;
  runDir: string;
  screenshotsDir: string;
}

export interface SavedReportPaths {
  runDir: string;
  jsonPath: string;
  htmlPath: string;
  markdownPath: string;
  docxPath: string;
  dashboardPath: string;
}

function getJakartaDateTime() {
  const now = new Date();
  const date = now.toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
  const time =
    now
      .toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
      .replace(/\./g, ':') + ' WIB';
  const safeTime = time.slice(0, 8).replace(/:/g, '-');
  return { date, time, safeTime };
}

export function createRunReportContext(caseKey: string): RunReportContext {
  const { date, safeTime } = getJakartaDateTime();
  const cleanKey = caseKey.replace(/[^a-zA-Z0-9_-]+/g, '_').toUpperCase();
  const runId = `${cleanKey}_${date}_${safeTime}`;
  const runDir = path.join(process.cwd(), 'reports', 'runs', runId);
  const screenshotsDir = path.join(runDir, 'screenshots');
  fs.mkdirSync(screenshotsDir, { recursive: true });
  return { runId, caseKey: cleanKey, runDir, screenshotsDir };
}

function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toRelativePosix(fromDir: string, targetFile?: string): string | undefined {
  if (!targetFile || !fs.existsSync(targetFile)) return undefined;
  return path.relative(fromDir, targetFile).split(path.sep).join('/');
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

export function renderHtmlReport(
  payload: RunReportPayload,
  htmlDir: string,
  recentRuns: Array<{ runId: string; caseTitle: string; date: string; passed: number; total: number; relHtml: string }> = []
): string {
  const total = payload.checkpoints.length;
  const passRate = total > 0 ? Math.round((payload.passedCount / total) * 100) : 0;
  const allPassed = payload.failedCount === 0 && total > 0;

  const rowsHtml = payload.checkpoints
    .map((cp) => {
      const relImg = toRelativePosix(htmlDir, cp.screenshotPath);
      const isOk = cp.status === 'SUCCESS';
      return `
      <tr class="${isOk ? 'row-ok' : 'row-fail'}">
        <td class="col-no">#${cp.stepNo}</td>
        <td>
          <div class="cp-title">${escapeHtml(cp.checkpointName)}</div>
          <div class="cp-role">${escapeHtml(cp.role)}</div>
          <div class="cp-url">${escapeHtml(cp.url)}</div>
        </td>
        <td class="col-dur">${formatDuration(cp.durationMs)}</td>
        <td class="col-status">
          <span class="badge ${isOk ? 'badge-ok' : 'badge-fail'}">${isOk ? 'PASS' : 'FAIL'}</span>
        </td>
        <td class="col-detail">${escapeHtml(cp.details)}</td>
        <td class="col-shot">
          ${
            relImg
              ? `<button class="thumb-btn" onclick="openLightbox('${escapeHtml(relImg)}', '${escapeHtml(cp.checkpointName)}')">
                   <img src="${escapeHtml(relImg)}" alt="Step ${cp.stepNo}" loading="lazy" />
                 </button>`
              : '<span class="muted">-</span>'
          }
        </td>
      </tr>`;
    })
    .join('');

  const historyHtml =
    recentRuns.length > 0
      ? `
    <section class="card history-card">
      <div class="section-head">
        <h2>Riwayat Eksekusi Terbaru</h2>
        <span class="muted">${recentRuns.length} run tersimpan</span>
      </div>
      <div class="history-list">
        ${recentRuns
          .map((r) => {
            const ok = r.passed === r.total && r.total > 0;
            return `<a class="history-item ${r.runId === payload.runId ? 'active' : ''}" href="${escapeHtml(r.relHtml)}">
              <div>
                <div class="h-title">${escapeHtml(r.caseTitle)}</div>
                <div class="h-meta">${escapeHtml(r.runId)} &bull; ${escapeHtml(r.date)}</div>
              </div>
              <span class="badge ${ok ? 'badge-ok' : 'badge-fail'}">${r.passed}/${r.total}</span>
            </a>`;
          })
          .join('')}
      </div>
    </section>`
      : '';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>E2E Report - ${escapeHtml(payload.caseTitle)}</title>
  <style>
    :root {
      --bg: #0b1120;
      --surface: #111827;
      --surface-2: #1e293b;
      --border: #263245;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --primary: #e11d48;
      --ok: #10b981;
      --ok-bg: rgba(16, 185, 129, 0.14);
      --fail: #ef4444;
      --fail-bg: rgba(239, 68, 68, 0.14);
      --accent: #38bdf8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
      padding: 28px 20px 60px;
    }
    .wrap { max-width: 1320px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }
    .header {
      background: linear-gradient(135deg, #162033 0%, #0f172a 100%);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px 28px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .brand { display: flex; align-items: center; gap: 16px; }
    .logo {
      width: 48px; height: 48px; border-radius: 12px;
      background: var(--primary); color: #fff;
      display: grid; place-items: center; font-weight: 800; font-size: 18px;
    }
    .brand h1 { font-size: 20px; font-weight: 700; }
    .brand p { font-size: 13px; color: var(--muted); margin-top: 2px; }
    .pill {
      padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 700;
      border: 1px solid transparent;
    }
    .pill-ok { background: var(--ok-bg); color: var(--ok); border-color: rgba(16,185,129,0.35); }
    .pill-fail { background: var(--fail-bg); color: var(--fail); border-color: rgba(239,68,68,0.35); }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; padding: 18px 20px;
    }
    .kpi-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); font-weight: 700; }
    .kpi-val { font-size: 26px; font-weight: 800; margin-top: 6px; }
    .kpi-sub { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .env-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-top: 12px; }
    .env-box {
      background: rgba(30, 41, 59, 0.55); border: 1px solid var(--border);
      border-radius: 10px; padding: 12px 14px; font-size: 12px;
    }
    .env-role { font-size: 11px; font-weight: 700; color: var(--accent); text-transform: uppercase; }
    .env-instansi { font-weight: 600; margin-top: 2px; }
    .env-email { color: var(--muted); font-family: ui-monospace, SFMono-Regular, monospace; font-size: 11px; margin-top: 2px; }
    .section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 10px; }
    .section-head h2 { font-size: 15px; font-weight: 700; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th {
      text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em;
      color: var(--muted); padding: 10px 12px; border-bottom: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.6);
    }
    td { padding: 12px; border-bottom: 1px solid rgba(38, 50, 69, 0.65); vertical-align: top; }
    tr:last-child td { border-bottom: none; }
    tr.row-fail td { background: rgba(239, 68, 68, 0.04); }
    .col-no { width: 48px; font-weight: 700; color: var(--muted); }
    .col-dur { width: 92px; white-space: nowrap; font-family: ui-monospace, monospace; font-size: 12px; }
    .col-status { width: 82px; white-space: nowrap; }
    .col-detail { max-width: 400px; font-size: 12.5px; color: #cbd5e1; word-break: break-word; }
    .col-shot { width: 140px; }
    .cp-title { font-weight: 600; color: #fff; }
    .cp-role { font-size: 11.5px; color: var(--accent); margin-top: 2px; }
    .cp-url { font-size: 11px; color: var(--muted); font-family: ui-monospace, monospace; margin-top: 2px; word-break: break-all; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; }
    .badge-ok { background: var(--ok-bg); color: var(--ok); }
    .badge-fail { background: var(--fail-bg); color: var(--fail); }
    .thumb-btn {
      border: 1px solid var(--border); border-radius: 8px; overflow: hidden;
      background: #000; padding: 0; cursor: pointer; display: block; width: 124px; height: 74px;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .thumb-btn:hover { transform: scale(1.03); border-color: var(--accent); }
    .thumb-btn img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .muted { color: var(--muted); font-size: 12px; }
    .history-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 10px; }
    .history-item {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border);
      background: rgba(30, 41, 59, 0.35); color: var(--text); text-decoration: none;
    }
    .history-item:hover, .history-item.active { border-color: var(--accent); background: rgba(56, 189, 248, 0.08); }
    .h-title { font-size: 12.5px; font-weight: 600; }
    .h-meta { font-size: 11px; color: var(--muted); margin-top: 2px; font-family: ui-monospace, monospace; }
    .lightbox {
      position: fixed; inset: 0; background: rgba(2, 6, 23, 0.88);
      display: none; align-items: center; justify-content: center; z-index: 9999; padding: 24px;
    }
    .lightbox.open { display: flex; }
    .lightbox-inner {
      max-width: 94vw; max-height: 92vh; background: var(--surface);
      border: 1px solid var(--border); border-radius: 14px; overflow: hidden;
      display: flex; flex-direction: column;
    }
    .lightbox-bar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 16px; border-bottom: 1px solid var(--border); font-size: 13px; font-weight: 600;
    }
    .lightbox-close {
      background: transparent; border: 1px solid var(--border); color: var(--text);
      border-radius: 8px; padding: 4px 10px; cursor: pointer; font-size: 12px;
    }
    .lightbox img { max-width: 92vw; max-height: 82vh; object-fit: contain; display: block; }
  </style>
</head>
<body>
  <div class="wrap">
    <header class="header">
      <div class="brand">
        <div class="logo">SDI</div>
        <div>
          <h1>${escapeHtml(payload.caseTitle)}</h1>
          <p>Run ID: <code>${escapeHtml(payload.runId)}</code> &bull; ${escapeHtml(payload.executionDate)} ${escapeHtml(payload.executionTime)} &bull; Target: <a href="${escapeHtml(payload.baseUrl)}" target="_blank" style="color:var(--accent)">${escapeHtml(payload.baseUrl)}</a></p>
        </div>
      </div>
      <div class="pill ${allPassed ? 'pill-ok' : 'pill-fail'}">
        ${allPassed ? 'ALL CHECKPOINTS PASSED' : `${payload.failedCount} CHECKPOINT FAILED`}
      </div>
    </header>

    <section class="kpi-grid">
      <div class="card">
        <div class="kpi-label">Total Checkpoint</div>
        <div class="kpi-val">${total}</div>
        <div class="kpi-sub">${payload.detailedStepsCount} langkah teknis terekam</div>
      </div>
      <div class="card">
        <div class="kpi-label">Berhasil</div>
        <div class="kpi-val" style="color:var(--ok)">${payload.passedCount}</div>
        <div class="kpi-sub">Success Rate: ${passRate}%</div>
      </div>
      <div class="card">
        <div class="kpi-label">Gagal</div>
        <div class="kpi-val" style="color:${payload.failedCount > 0 ? 'var(--fail)' : 'var(--muted)'}">${payload.failedCount}</div>
        <div class="kpi-sub">${payload.failedCount === 0 ? 'Bebas error' : 'Periksa rincian error di tabel'}</div>
      </div>
      <div class="card">
        <div class="kpi-label">Total Durasi</div>
        <div class="kpi-val" style="color:var(--accent)">${formatDuration(payload.totalDurationMs)}</div>
        <div class="kpi-sub">Reusable multi-role session</div>
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <h2>Konfigurasi Akun &amp; Instansi</h2>
        <span class="muted">${escapeHtml(payload.baseUrl)}</span>
      </div>
      <div class="env-grid">
        <div class="env-box">
          <div class="env-role">Pemohon Data</div>
          <div class="env-instansi">${escapeHtml(payload.accounts.pemohon.instansi)}</div>
          <div class="env-email">${escapeHtml(payload.accounts.pemohon.email)}</div>
        </div>
        <div class="env-box">
          <div class="env-role">Penyedia / Walidata</div>
          <div class="env-instansi">${escapeHtml(payload.accounts.penyedia.instansi)}</div>
          <div class="env-email">${escapeHtml(payload.accounts.penyedia.email)}</div>
        </div>
        <div class="env-box">
          <div class="env-role">Sekretariat</div>
          <div class="env-instansi">${escapeHtml(payload.accounts.sekretariat.instansi)}</div>
          <div class="env-email">${escapeHtml(payload.accounts.sekretariat.email)}</div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <h2>Rincian Eksekusi Checkpoint</h2>
        <span class="muted">Klik thumbnail untuk memperbesar screenshot</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Checkpoint &amp; URL</th>
              <th>Durasi</th>
              <th>Status</th>
              <th>Keterangan</th>
              <th>Evidence</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    ${historyHtml}
  </div>

  <div id="lightbox" class="lightbox" onclick="if(event.target===this) closeLightbox()">
    <div class="lightbox-inner">
      <div class="lightbox-bar">
        <span id="lightbox-title">Evidence</span>
        <button class="lightbox-close" onclick="closeLightbox()">Tutup (ESC)</button>
      </div>
      <img id="lightbox-img" src="" alt="Evidence Preview" />
    </div>
  </div>

  <script>
    function openLightbox(src, title) {
      document.getElementById('lightbox-img').src = src;
      document.getElementById('lightbox-title').textContent = title;
      document.getElementById('lightbox').classList.add('open');
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('open');
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  </script>
</body>
</html>`;
}

export function listRecentRuns(limit = 12): Array<{
  runId: string;
  caseTitle: string;
  date: string;
  passed: number;
  total: number;
  jsonPath: string;
  htmlPath: string;
}> {
  const runsRoot = path.join(process.cwd(), 'reports', 'runs');
  if (!fs.existsSync(runsRoot)) return [];

  const dirs = fs
    .readdirSync(runsRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const jsonPath = path.join(runsRoot, d.name, 'report.json');
      const htmlPath = path.join(runsRoot, d.name, 'report.html');
      const mtime = fs.existsSync(jsonPath) ? fs.statSync(jsonPath).mtimeMs : 0;
      return { name: d.name, jsonPath, htmlPath, mtime };
    })
    .filter((d) => d.mtime > 0)
    .sort((a, b) => b.mtime - a.mtime)
    .slice(0, limit);

  const items: Array<{
    runId: string;
    caseTitle: string;
    date: string;
    passed: number;
    total: number;
    jsonPath: string;
    htmlPath: string;
  }> = [];

  for (const d of dirs) {
    try {
      const parsed = JSON.parse(fs.readFileSync(d.jsonPath, 'utf-8')) as RunReportPayload;
      items.push({
        runId: parsed.runId || d.name,
        caseTitle: parsed.caseTitle || parsed.caseKey || d.name,
        date: `${parsed.executionDate || ''} ${parsed.executionTime || ''}`.trim(),
        passed: parsed.passedCount ?? 0,
        total: parsed.checkpoints?.length ?? 0,
        jsonPath: d.jsonPath,
        htmlPath: d.htmlPath
      });
    } catch {
      // Abaikan file JSON korup
    }
  }
  return items;
}

export async function saveRunReportSuite(
  ctx: RunReportContext,
  caseTitle: string,
  checkpoints: CheckpointRecord[],
  stepLogger?: StepLogger
): Promise<SavedReportPaths> {
  const { date, time } = getJakartaDateTime();
  const passedCount = checkpoints.filter((c) => c.status === 'SUCCESS').length;
  const failedCount = checkpoints.filter((c) => c.status === 'FAILED').length;
  const totalDurationMs = checkpoints.reduce((acc, c) => acc + c.durationMs, 0);
  const detailedSteps = stepLogger?.getLogs() || [];

  const payload: RunReportPayload = {
    runId: ctx.runId,
    caseKey: ctx.caseKey,
    caseTitle,
    baseUrl: BASE_URL,
    executionDate: date,
    executionTime: time,
    totalDurationMs,
    passedCount,
    failedCount,
    accounts: {
      pemohon: { instansi: ACCOUNTS.pemohon.instansiName, email: ACCOUNTS.pemohon.username },
      penyedia: { instansi: ACCOUNTS.penyedia.instansiName, email: ACCOUNTS.penyedia.username },
      sekretariat: { instansi: ACCOUNTS.sekretariat.instansiName, email: ACCOUNTS.sekretariat.username }
    },
    checkpoints,
    detailedStepsCount: detailedSteps.length
  };

  // 1. JSON
  const jsonPath = path.join(ctx.runDir, 'report.json');
  fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2), 'utf-8');

  // 2. Markdown
  const mdLines: string[] = [
    `# Laporan E2E Automation — ${caseTitle}`,
    '',
    `- **Run ID**: \`${ctx.runId}\``,
    `- **Waktu Eksekusi**: ${date} ${time}`,
    `- **Target URL**: ${BASE_URL}`,
    `- **Ringkasan**: ${passedCount}/${checkpoints.length} PASS, ${failedCount} FAIL (${formatDuration(totalDurationMs)})`,
    '',
    '## Akun Pengujian',
    '| Role | Instansi | Email |',
    '| :--- | :--- | :--- |',
    `| Pemohon | ${ACCOUNTS.pemohon.instansiName} | \`${ACCOUNTS.pemohon.username}\` |`,
    `| Penyedia | ${ACCOUNTS.penyedia.instansiName} | \`${ACCOUNTS.penyedia.username}\` |`,
    `| Sekretariat | ${ACCOUNTS.sekretariat.instansiName} | \`${ACCOUNTS.sekretariat.username}\` |`,
    '',
    '## Ringkasan Checkpoint',
    '| No | Checkpoint | Role | Durasi | Status | Keterangan |',
    '| :---: | :--- | :--- | :---: | :---: | :--- |',
    ...checkpoints.map(
      (c) =>
        `| ${c.stepNo} | ${c.checkpointName} | ${c.role} | ${formatDuration(c.durationMs)} | ${c.status === 'SUCCESS' ? 'PASS' : 'FAIL'} | ${c.details.replace(/\|/g, '/')} |`
    )
  ];
  const markdownPath = path.join(ctx.runDir, 'report.md');
  fs.writeFileSync(markdownPath, mdLines.join('\n'), 'utf-8');

  // 3. Standalone HTML di folder run
  const htmlPath = path.join(ctx.runDir, 'report.html');
  const recentForRun = listRecentRuns(10).map((r) => ({
    ...r,
    relHtml: path.relative(ctx.runDir, r.htmlPath).split(path.sep).join('/')
  }));
  fs.writeFileSync(htmlPath, renderHtmlReport(payload, ctx.runDir, recentForRun), 'utf-8');

  // 4. Dashboard utama di reports/dashboard.html
  const reportsRoot = path.join(process.cwd(), 'reports');
  const dashboardPath = path.join(reportsRoot, 'dashboard.html');
  const recentForDashboard = listRecentRuns(12).map((r) => ({
    ...r,
    relHtml: path.relative(reportsRoot, r.htmlPath).split(path.sep).join('/')
  }));
  fs.writeFileSync(dashboardPath, renderHtmlReport(payload, reportsRoot, recentForDashboard), 'utf-8');

  // 5. Word (.docx)
  const docxPath = path.join(ctx.runDir, 'report.docx');
  const checkpointSteps = checkpoints.map((r) => ({
    stepNo: r.stepNo,
    moduleCode: ctx.caseKey,
    date,
    time,
    actionType: 'VERIFY',
    selectorId: r.url || '-',
    fieldLabel: `${r.checkpointName} [${r.role}]`,
    progressText: r.checkpointName,
    resultText: r.details || '-',
    durationMs: r.durationMs,
    status: r.status,
    screenshotPath: r.screenshotPath
  }));

  const wordData: WordReportData = {
    runId: ctx.runId,
    baseUrl: BASE_URL,
    accountsSummary: `Pemohon: ${ACCOUNTS.pemohon.username} | Penyedia: ${ACCOUNTS.penyedia.username} | Sekretariat: ${ACCOUNTS.sekretariat.username}`,
    executionDate: date,
    executionTime: time,
    selectedSequence: [ctx.caseKey],
    dataSource: caseTitle,
    moduleSummary: {
      [ctx.caseKey]: {
        title: caseTitle,
        route: checkpoints[0]?.url || BASE_URL,
        status: failedCount > 0 ? 'FAILED' : 'SUCCESS',
        startTime: `${date} ${time}`,
        endTime: `${date} ${time}`,
        durationSec: `${(totalDurationMs / 1000).toFixed(2)} s`
      }
    },
    steps: checkpointSteps
  };
  await exportReportToWord(wordData, docxPath);

  // 6. Cetak ringkasan terminal rapi
  printCheckpointSummaryTable(caseTitle, checkpoints, totalDurationMs, {
    runDir: ctx.runDir,
    jsonPath,
    htmlPath,
    markdownPath,
    docxPath,
    dashboardPath
  });

  return { runDir: ctx.runDir, jsonPath, htmlPath, markdownPath, docxPath, dashboardPath };
}

export function printCheckpointSummaryTable(
  title: string,
  checkpoints: CheckpointRecord[],
  totalDurationMs: number,
  paths?: SavedReportPaths
) {
  const passed = checkpoints.filter((c) => c.status === 'SUCCESS').length;
  const failed = checkpoints.length - passed;

  console.log('\n╔══════════════════════════════════════════════════════════════════════════════════════════╗');
  console.log(`║  📊 REKAPITULASI: ${title.slice(0, 69).padEnd(69)} ║`);
  console.log('╠════╦══════════════════════════════════════════╦══════════╦══════════╦════════════════════╣');
  console.log('║ No ║ Checkpoint                               ║ Durasi   ║ Status   ║ Role               ║');
  console.log('╠════╬══════════════════════════════════════════╬══════════╬══════════╬════════════════════╣');
  checkpoints.forEach((r) => {
    const no = String(r.stepNo).padEnd(2);
    const name = r.checkpointName.slice(0, 40).padEnd(40);
    const dur = formatDuration(r.durationMs).padEnd(8);
    const st = (r.status === 'SUCCESS' ? '✅ PASS' : '❌ FAIL').padEnd(8);
    const role = r.role.slice(0, 18).padEnd(18);
    console.log(`║ ${no} ║ ${name} ║ ${dur} ║ ${st} ║ ${role} ║`);
  });
  console.log('╠════╩══════════════════════════════════════════╩══════════╩══════════╩════════════════════╣');
  console.log(
    `║  Hasil: ${passed}/${checkpoints.length} PASS, ${failed} FAIL  •  Total Durasi: ${formatDuration(totalDurationMs).padEnd(10)}  •  Target: ${BASE_URL.slice(0, 26).padEnd(26)} ║`
  );
  console.log('╚══════════════════════════════════════════════════════════════════════════════════════════╝');

  if (paths) {
    console.log(`  🌐 Dashboard HTML : ${paths.dashboardPath}`);
    console.log(`  📄 Report HTML    : ${paths.htmlPath}`);
    console.log(`  📝 Report Word    : ${paths.docxPath}`);
    console.log(`  📋 Report MD/JSON : ${paths.markdownPath}`);
    console.log('');
  }
}

