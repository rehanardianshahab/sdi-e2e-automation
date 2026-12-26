# 🚀 SDI E2E Automation — Portal Satu Data Indonesia (SKDN)

Suite automasi pengujian End-to-End (E2E) berbasis **Playwright** dan **TypeScript** untuk memvalidasi alur bisnis lengkap modul **SKDN (Sistem Katalog Data Nasional)** pada Portal Satu Data Indonesia — mulai dari Perencanaan Kebutuhan Data, Registrasi Dataset 3 Langkah, Review & Publikasi, Registrasi Layanan SKDN/SPLP, hingga Pengajuan & Pemberian Akses Data (TTD BAST).

---

## ✨ Fitur Utama
- **Multi-Role Session Pool**: Reuse sesi browser (`BrowserContext`) per role (**Pemohon**, **Penyedia**, **Sekretariat**) sehingga tiap role hanya login 1 kali sepanjang alur E2E — memangkas durasi eksekusi hingga 50–60%.
- **Kompatibel Desain Sistem Terbaru (`fe-dev-2026`)**: Mendukung `<AdvanceDropdown>` (Radix Popover combobox + pencarian), alur dinamis **PA-01** (pilih Dataset sebelum dropdown Layanan aktif), **Step 2 TTD BAST**, dan scoping **VA-02**.
- **RBAC Fail-Fast Guard**: Langsung mendeteksi dan melaporkan `active_role` jika akun ditolak middleware RBAC (redirect ke `/dashboard`).
- **Pelaporan Terpadu & Rapi**: Setiap eksekusi otomatis menghasilkan **Dashboard HTML interaktif** (dengan lightbox screenshot & riwayat run), dokumen **Word (`.docx`)**, **Markdown (`.md`)**, dan **JSON** terorganisir per run.

---

## 📋 Prasyarat
- **Node.js** v20+ (disarankan v22+)
- **npm** v9+
- **Playwright Chromium**

---

## 🛠️ Instalasi

```bash
# 1. Clone repositori & pindah ke branch aktif
git checkout update-flow-akses

# 2. Install dependensi
npm install

# 3. Install browser Chromium untuk Playwright (jika belum)
npx playwright install chromium
```

---

## ⚙️ Konfigurasi (`.env`)

Buat atau sesuaikan file `.env` di root proyek:

```env
# 1. Target Aplikasi SDI
BASE_URL=https://portal-frontend.sdi.work.gd
API_BASE_URL=https://portal-frontend.sdi.work.gd/api/v1

# 2. Runtime Playwright (opsional)
HEADLESS=false          # Set true untuk mode tanpa jendela browser
SLOW_MO=0               # Jeda antar aksi dalam ms (0 = tercepat)
ACTION_TIMEOUT_MS=45000 # Timeout default interaksi elemen

# 3. Akun Multi-Role
# Pemohon: BADAN RISET DAN INOVASI NASIONAL (BRIN)
USER_PENGUSUL_USERNAME=walidata.de.produsen@yopmail.com
USER_PENGUSUL_PASSWORD=123456789

# Penyedia / Walidata: KEMENTERIAN DALAM NEGERI (Kemendagri)
USER_WALIDATA_USERNAME=exchange@test.kemendagri.go.id
USER_WALIDATA_PASSWORD=123456789

# Sekretariat: SEKRETARIAT SDI
USER_SEKRETARIAT_USERNAME=sekretariat.sdi@yopmail.com
USER_SEKRETARIAT_PASSWORD=123456789

# 4. Gemini AI Data Generator (opsional)
USE_AI_GENERATOR=false
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

> **Catatan RBAC**: Pastikan akun Pemohon (`USER_PENGUSUL_USERNAME`) memiliki `active_role.SKDN` aktif di server target agar dapat mengakses rute `/perencanaan/kebutuhan-data` dan `/pengajuan-akses/tambah`.

---

## ▶️ Cara Menjalankan Pengujian

### 1. Menu Interaktif (Disarankan)
```bash
npm start
```
Anda akan diminta memilih mode eksekusi dan skenario pengujian secara interaktif di terminal.

### 2. Menjalankan Skenario Spesifik Secara Langsung
| Perintah | Deskripsi Skenario |
| :--- | :--- |
| `npm run check:terbatas` | **Case 01**: Perencanaan ➔ Penetapan ➔ Registrasi Data **Terbatas** ➔ Publish |
| `npm run check:tertutup` | **Case 02**: Perencanaan ➔ Penetapan ➔ Registrasi Data **Tertutup** ➔ Publish |
| `npm run check:revisi` | **Case 03**: Registrasi ➔ Review Tolak (✕) ➔ Edit Revisi ➔ Review Setuju (✓) Publish |
| `npm run check:layanan` | **Case 04**: Registrasi Layanan SKDN (`/registrasi/layanan`) ➔ Verifikasi Approval LID (`/splp`) |
| `npm run check:pengajuan-akses` | **Case 05**: Full E2E Kebutuhan Data s.d. Pengajuan Akses 2-Step & Persetujuan TTD BAST |
| `npm run check:all` | Menjalankan seluruh Case 01 s.d. Case 05 secara berurutan |

### 3. Menjalankan dalam Mode Headless (CI / Latar Belakang)
- **PowerShell (Windows):**
  ```powershell
  $env:HEADLESS='true'; npm run check:pengajuan-akses
  ```
- **Bash / macOS / Linux:**
  ```bash
  HEADLESS=true npm run check:pengajuan-akses
  ```

### 4. Menjalankan via Playwright Test Runner
```bash
npm test                 # Jalankan suite tests/sdi-lifecycle.spec.ts
npm run test:ui          # Jalankan dengan Playwright UI Mode
npm run report:playwright # Buka laporan bawaan Playwright (khusus hasil npm test)
```

---

## 📊 Melihat & Mengekspor Laporan

Setiap kali pengujian selesai, laporan otomatis tersimpan di folder `reports/`:

```text
reports/
├── dashboard.html                          # Dashboard utama (selalu menampilkan run terbaru + riwayat)
└── runs/
    └── <CASE>_<YYYY-MM-DD>_<HH-mm-ss>/
        ├── report.html                     # Laporan HTML standalone + lightbox screenshot
        ├── report.docx                     # Dokumen Microsoft Word siap kirim ke tim QA/Stakeholder
        ├── report.md                       # Ringkasan tabel Markdown
        ├── report.json                     # Payload data hasil pengujian terstruktur
        └── screenshots/                    # Evidence PNG per checkpoint (pass/fail)
```

Perintah bantu laporan:
```bash
npm run report            # Membangun ulang & membuka reports/dashboard.html (hasil check:*)
npm run report:open       # Langsung membuka reports/dashboard.html di browser
npm run report:web        # Alias dari npm run report
npm run report:word       # Konversi manual file report JSON menjadi .docx
npm run report:playwright # Buka laporan bawaan Playwright (hasil npm test)
```

---

## 📁 Struktur Proyek

```text
sdi-e2e-automation/
├── .env                                    # Konfigurasi URL & akun pengujian
├── playwright.config.ts                    # Konfigurasi Playwright Test
├── QA-FLOW-SPECIFICATION.md                # Matriks spesifikasi skenario & selector QA
├── fixtures/                               # File uji (surat-permohonan-dummy.pdf, Excel data model)
├── reports/                                # Output laporan (dashboard.html & runs/<runId>/)
├── tests/
│   └── sdi-lifecycle.spec.ts               # Playwright Test spec untuk Case 01–05
└── src/
    ├── cli.ts                              # Entry point CLI interaktif
    ├── config/
    │   ├── env.ts                          # Konfigurasi terpusat BASE_URL, ACCOUNTS, & runtime
    │   └── page-error-avoidance.ts         # Aturan pencegahan error & popup
    ├── pages/
    │   └── auth.page.ts                    # Otomasi login, Terms scroll, & pengecekan sesi
    ├── flows/
    │   ├── verify-page-access.ts           # Skenario Case 01–05 (modular + reusable session)
    │   ├── full-sdi-lifecycle.ts           # Seeding Modul A–E berurutan
    │   └── register-kemenpora-mtn-flow.ts  # Import registrasi dataset dari Excel
    ├── generators/                         # Generator payload data uji (Static, Excel, Gemini AI)
    └── utils/
        ├── browser-session-pool.ts         # Pool BrowserContext reusable per role
        ├── id-helper.ts                    # Helper interaksi DOM & selectAdvanceDropdown()
        ├── instansi-helper.ts              # Pemetaan pasangan instansi Pemohon <-> Penyedia
        ├── page-error-guard.ts             # Navigasi aman, dismiss popup, validasi form
        ├── report-suite.ts                 # Generator laporan terpadu (HTML, Word, MD, JSON)
        ├── generate-web-report.ts          # Rebuild dashboard.html dinamis dari report.json
        ├── word-report-exporter.ts         # Exporter dokumen Word (.docx)
        └── step-logger.ts                  # Pencatatan langkah teknis & screen capture
```

---

## 🔍 Troubleshooting
- **Redirect kembali ke `/dashboard` saat membuka halaman SKDN**: Periksa `active_role` akun di `/api/auth/session`. Akun wajib memiliki role pada app `SKDN` (mis. `WALIDATA`, `PRODUSEN`, atau `SEKRETARIAT`).
- **Dropdown Layanan di `/pengajuan-akses/tambah` tetap disabled**: Pastikan dataset yang dipilih pada langkah sebelumnya sudah berstatus **Published** dan telah memiliki layanan aktif di `/registrasi/layanan` + `/splp`.
- **Cek error TypeScript sebelum menjalankan**:
  ```bash
  npx tsc --noEmit
  ```

