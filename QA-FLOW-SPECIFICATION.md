# 🇮🇩 SPESIFIKASI ALUR PENGUJIAN END-TO-END (QA FLOW SPECIFICATION)
**Portal Satu Data Indonesia (SDI) — Modul SKDN**  
*Target Environment*: `https://portal-frontend.sdi.work.gd/`  
*Branch Automasi*: `update-flow-akses`  
*Disinkronkan dengan*: `fe-dev-2026` (`feat/skdn-adjust-uat`)

> Dokumen ini disusun untuk Tim Quality Assurance (QA) guna memvalidasi kesesuaian alur bisnis aktual (*business flow*) modul SKDN dengan skrip automasi pengujian yang telah diimplementasikan.

---

## 👥 AKUN PENGUJIAN YANG DIGUNAKAN
| Role / Aktor | Instansi | Email Akun | Password | Catatan Role SKDN |
| :--- | :--- | :--- | :--- | :--- |
| **Pemohon / Pengusul Data** | Badan Riset dan Inovasi Nasional (`BADAN RISET DAN INOVASI NASIONAL`) | `walidata.de.produsen@yopmail.com` | `123456789` | `SKDN: WALIDATA` |
| **Penyedia / Walidata / Produsen** | Kementerian Dalam Negeri (`KEMENTERIAN DALAM NEGERI`) | `exchange@test.kemendagri.go.id` | `123456789` | Wajib memiliki `active_role.SKDN` aktif |
| **Sekretariat SDI** | Sekretariat Satu Data Indonesia (`SEKRETARIAT SDI`) | `sekretariat.sdi@yopmail.com` | `123456789` | `SKDN: SEKRETARIAT` |

---

## 🔄 CATATAN PERUBAHAN UI/FLOW TERBARU (`fe-dev-2026`)
1. **Migrasi `<AdvanceDropdown>`**: Seluruh dropdown pada Kebutuhan Data (`#button-kebutuhan-form-instansi-trigger`, `#input-kebutuhan-form-produsen-data`), Dataset Form Step 1 & Step 3, Registrasi Layanan, serta Pengajuan Akses menggunakan komponen `<AdvanceDropdown>` (`role="combobox"` + `#<id>-search` + `button[role="option"]`).
2. **Alur Pengajuan Akses via Jelajah Data / Layanan Data**: Pemohon mengakses `/jelajah-data`, mencari dataset target (`#input-jelajah-search`), membuka detail (`/jelajah-data/[id]`), lalu mengklik **Ajukan Permohonan Akses LID** (`#button-jelajah-layanan-ajukan-akses-0`) yang otomatis mengarahkan ke `/pengajuan-akses/tambah/[id]?serviceId=...` dengan **Nama Dataset** dan **Layanan yang Diminta** otomatis terisi & terkunci.
3. **Pengesahan BAST 2-Step (Non BSRE & BSRE)**: Step 2 Pengajuan Akses (`/pengajuan-akses/tambah`) dan Modal Persetujuan Penyedia (`/pemberian-akses`) menyediakan tab **Tanda Tangan Non BSRE** (unggah PNG) dan **Tanda Tangan BSRE** (NIK + Passphrase). Automasi E2E menggunakan tab default **Non BSRE**.
4. **Scoping Pemberian Akses (VA-02)**: Tombol Persetujuan Akhir (`#button-pemberian-akses-persetujuan-0`) hanya tampil bagi akun Penyedia yang instansinya cocok dengan `instansiPenyedia` pada permohonan (BRIN).

---

## 📌 MATRIKS SKENARIO PENGUJIAN (CASE 01 S.D. CASE 05)

### CASE-01: Case Data Terbatas (Klasifikasi Risiko Terbatas)
- **Kategori**: Perencanaan s.d. Publikasi Dataset
- **Perintah**: `npm run check:terbatas`
- **Deskripsi**: Alur lengkap dataset berklasifikasi Terbatas dari Kemendagri (Pemohon) ke BRIN (Penyedia) hingga Published oleh Sekretariat SDI.

| Step | Aktor & Akun | Halaman / Rute | Aksi Pengujian | Elemen UI / Selector Kunci | Hasil yang Diharapkan (Expected Result) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Pemohon (Kemendagri)**<br><small>`exchange@test.kemendagri.go.id`</small> | `/perencanaan/kebutuhan-data` | Login Kemendagri & mengajukan usulan kebutuhan data baru dengan instansi target **BADAN RISET DAN INOVASI NASIONAL**, memilih Unit Kerja Produsen (opsional cascading `AdvanceDropdown`), mengisi Walidata & Tujuan Pengusulan. | `#button-kebutuhan-ajukan`<br>`#input-kebutuhan-form-nama-data`<br>`#button-kebutuhan-form-instansi-trigger`<br>`#input-kebutuhan-form-produsen-data`<br>`#input-kebutuhan-form-tujuan-pengusulan`<br>`#button-kebutuhan-form-submit` | Usulan tercatat di tabel Kebutuhan Data dengan status awal **"Diajukan"**. |
| **#2** | **Sekretariat SDI**<br><small>`sekretariat.sdi@yopmail.com`</small> | `/perencanaan/kebutuhan-data` | Sekretariat membuka modal detail/penetapan usulan, mengisi catatan review, lalu menekan tombol **"Dapat Disediakan"**. | `button:has-text("Penetapan")`<br>`#input-kebutuhan-detail-catatan-review`<br>`#button-kebutuhan-detail-dapat-disediakan` | Status usulan kebutuhan data berubah menjadi **"Dapat Disediakan"**. |
| **#3** | **Penyedia (BRIN)**<br><small>`walidata.de.produsen@yopmail.com`</small> | `/registrasi/data` ➔ `/dataset-form/baru/[id]` | Penyedia mengisi registrasi dataset: Step 1 (Deskripsi maks 255 karakter, Klasifikasi: `Terbatas`, Tema, Jenis Data, Dampak, Frekuensi via `AdvanceDropdown`), Step 2 (Tambah Entitas), Step 3 (Tambah Kamus Data) & Submit registrasi. | `#button-registrasi-data-registrasikan-0`<br>`#button-dataset-step1-risiko-terbatas`<br>`#select-dataset-step1-tema`<br>`#button-dataset-next-step`<br>`#button-dataset-open-confirm-submit`<br>`#input-dataset-confirm-tnc`<br>`#button-dataset-confirm-submit` | Dataset terdaftar dan status berubah menjadi **"Menunggu Validasi"**. |
| **#4** | **Sekretariat SDI**<br><small>`sekretariat.sdi@yopmail.com`</small> | `/registrasi/data` ➔ `/dataset-form/review/[id]` | Sekretariat meninjau form registrasi Step 1–3, lalu menyetujui dataset. | `#button-registrasi-data-review-0`<br>`#button-dataset-step1-review-approve`<br>`#button-dataset-review-approve` | Dataset berhasil divalidasi dan berstatus **"Published"**. |

---

### CASE-02: Case Data Tertutup (Klasifikasi Risiko Tertutup / Rahasia Negara)
- **Kategori**: Perencanaan s.d. Publikasi Dataset
- **Perintah**: `npm run check:tertutup`
- **Deskripsi**: Alur lengkap dataset berklasifikasi Tertutup dengan dampak kerahasiaan, integritas, dan ketersediaan **Tinggi**.

| Step | Aktor & Akun | Halaman / Rute | Aksi Pengujian | Elemen UI / Selector Kunci | Hasil yang Diharapkan (Expected Result) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Pemohon (Kemendagri)** | `/perencanaan/kebutuhan-data` | Mengajukan usulan kebutuhan data tertutup strategis ke BRIN. | `#button-kebutuhan-ajukan`<br>`#button-kebutuhan-form-instansi-trigger` | Usulan terkirim dengan status **"Diajukan"**. |
| **#2** | **Sekretariat SDI** | `/perencanaan/kebutuhan-data` | Menetapkan usulan menjadi **"Dapat Disediakan"**. | `button:has-text("Penetapan")`<br>`#button-kebutuhan-detail-dapat-disediakan` | Status usulan menjadi **"Dapat Disediakan"**. |
| **#3** | **Penyedia (BRIN)** | `/registrasi/data` ➔ `/dataset-form/baru/[id]` | Mengisi form registrasi dengan Klasifikasi **"Tertutup"**, Dampak **"Tinggi"**, Entitas & Kamus Data, lalu kirim. | `#button-dataset-step1-risiko-tertutup`<br>`#select-dataset-step1-dampak-kerahasiaan`<br>`#button-dataset-open-confirm-submit` | Dataset berstatus **"Menunggu Validasi"** dengan parameter kerahasiaan tertutup. |
| **#4** | **Sekretariat SDI** | `/registrasi/data` ➔ `/dataset-form/review/[id]` | Sekretariat mereview kelayakan data tertutup dan menyetujui publikasi. | `#button-registrasi-data-review-0`<br>`#button-dataset-review-approve` | Dataset berstatus **"Published"**. |

---

### CASE-03: Case Revisi Registrasi Data (Review Tolak ✕ ➔ Edit ➔ Setuju ✓ Published)
- **Kategori**: Siklus Evaluasi & Revisi Dataset
- **Perintah**: `npm run check:revisi`
- **Deskripsi**: Pengujian siklus penolakan review Step 1 (✕), perbaikan oleh Penyedia (BRIN), hingga persetujuan akhir Published oleh Sekretariat SDI.

| Step | Aktor & Akun | Halaman / Rute | Aksi Pengujian | Elemen UI / Selector Kunci | Hasil yang Diharapkan (Expected Result) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Pemohon (Kemendagri)** | `/perencanaan/kebutuhan-data` | Mengajukan usulan kebutuhan data baru untuk skenario revisi. | `#button-kebutuhan-ajukan`<br>`#button-kebutuhan-form-submit` | Usulan terbit dengan status **"Diajukan"**. |
| **#2** | **Sekretariat SDI** | `/perencanaan/kebutuhan-data` | Menetapkan usulan menjadi **"Dapat Disediakan"**. | `#button-kebutuhan-detail-dapat-disediakan` | Status usulan menjadi **"Dapat Disediakan"**. |
| **#3** | **Penyedia (BRIN)** | `/registrasi/data` ➔ `/dataset-form/baru/[id]` | Mengisi registrasi Step 1–3 dan mengirim registrasi awal. | `#button-registrasi-data-registrasikan-0`<br>`#button-dataset-confirm-submit` | Dataset berstatus **"Menunggu Validasi"**. |
| **#4** | **Sekretariat SDI** | `/registrasi/data` ➔ `/dataset-form/review/[id]` | Menandai Step 1 **Ditolak (✕)**, mengisi catatan revisi, lalu klik **"Kembalikan untuk Revisi"** di Step 3. | `#button-dataset-step1-review-reject`<br>`#textarea-dataset-step1-review-note`<br>`#button-dataset-review-revision` | Dataset dikembalikan ke Penyedia dengan status **"Perlu Revisi"**. |
| **#5** | **Penyedia (BRIN)** | `/registrasi/data` ➔ `/dataset-form/revisi/[id]` | Membuka form revisi, memperbarui deskripsi teknis, lalu mengirim ulang registrasi. | `#button-registrasi-data-revisi-0`<br>`#input-dataset-step1-deskripsi`<br>`#button-dataset-confirm-submit` | Dataset diperbarui dan status kembali menjadi **"Menunggu Validasi"**. |
| **#6** | **Sekretariat SDI** | `/registrasi/data` ➔ `/dataset-form/review/[id]` | Menyetujui Step 1 (✓) dan menekan **"Setujui Dataset (Published)"**. | `#button-dataset-step1-review-approve`<br>`#button-dataset-review-approve` | Dataset hasil revisi resmi berstatus **"Published"**. |

---

### CASE-04: Case Registrasi Layanan SKDN & Verifikasi Portal SPLP
- **Kategori**: Interoperabilitas & Pendaftaran Layanan
- **Perintah**: `npm run check:layanan`
- **Deskripsi**: Pendaftaran layanan interoperabilitas melalui katalog SKDN pada `/registrasi/layanan`, lalu verifikasi Approval LID di `/splp`.

| Step | Aktor & Akun | Halaman / Rute | Aksi Pengujian | Elemen UI / Selector Kunci | Hasil yang Diharapkan (Expected Result) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Penyedia (BRIN)**<br><small>`walidata.de.produsen@yopmail.com`</small> | `/registrasi/layanan` | Membuka halaman Registrasi Layanan, klik tombol **Tambah Layanan** pada baris dataset, pilih **Tambah di SKDN**, isi Nama Layanan, Deskripsi, Format (`AdvanceDropdown`), Keamanan (`AdvanceDropdown`), URL Dokumentasi & Endpoint, lalu klik **Simpan Layanan di SKDN**. | `#button-layanan-aksi-tambah-0`<br>`#button-layanan-platform-skdn`<br>`#input-layanan-form-nama`<br>`#input-layanan-form-deskripsi`<br>`#input-layanan-form-format`<br>`#input-layanan-form-keamanan`<br>`#input-layanan-form-dokumentasi`<br>`#input-layanan-form-endpoint`<br>`#button-layanan-form-submit` | Layanan SKDN berhasil tersimpan pada katalog layanan SDI. |
| **#2** | **Penyedia (BRIN)** | `/splp` ➔ Tab Verifikasi Layanan | Berpindah ke `/splp`, buka tab **Verifikasi Layanan**, lalu klik **Approve LID** pada layanan yang baru didaftarkan. | `#button-splp-tab-verifikasi`<br>`tbody tr:first-child button:has-text("Approve LID")` | Layanan terverifikasi dan berstatus **Approval LID**. |

---

### CASE-05: Case Full E2E Kebutuhan Data s.d. Pemberian Akses & Pengesahan BAST
- **Kategori**: Siklus Hidup Lengkap Antarinstansi (Modul A s.d. E)
- **Perintah**: `npm run check:pengajuan-akses`
- **Deskripsi**: Alur end-to-end lengkap memanfaatkan *reusable browser session* per role (Kemendagri, Sekretariat SDI, BRIN).

| Step | Aktor & Akun | Halaman / Rute | Aksi Pengujian | Elemen UI / Selector Kunci | Hasil yang Diharapkan (Expected Result) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **#1** | **Pemohon (Kemendagri)** | `/perencanaan/kebutuhan-data` | Ajukan usulan kebutuhan data baru ke BRIN. | `#button-kebutuhan-ajukan`<br>`#button-kebutuhan-form-instansi-trigger`<br>`#button-kebutuhan-form-submit` | Usulan tercatat dengan status **"Diajukan"**. |
| **#2** | **Sekretariat SDI** | `/perencanaan/kebutuhan-data` | Penetapan usulan menjadi **"Dapat Disediakan"**. | `button:has-text("Penetapan")`<br>`#button-kebutuhan-detail-dapat-disediakan` | Status berubah menjadi **"Dapat Disediakan"**. |
| **#3** | **Penyedia (BRIN)** | `/registrasi/data` ➔ `/dataset-form/baru/[id]` | Registrasi Dataset Step 1–3 (`Terbatas`) & kirim. | `#button-registrasi-data-registrasikan-0`<br>`#button-dataset-confirm-submit` | Dataset berstatus **"Menunggu Validasi"**. |
| **#4** | **Sekretariat SDI** | `/registrasi/data` ➔ `/dataset-form/review/[id]` | Review Step 1–3 & publish dataset. | `#button-registrasi-data-review-0`<br>`#button-dataset-review-approve` | Dataset berstatus **"Published"**. |
| **#5** | **Penyedia (BRIN)** | `/registrasi/layanan` ➔ `/splp` | Tambah layanan SKDN & Approve LID di `/splp`. | `#button-layanan-aksi-tambah-0`<br>`#button-layanan-platform-skdn`<br>`#button-layanan-form-submit` | Layanan SKDN aktif & siap diajukan aksesnya. |
| **#6** | **Pemohon (BRIN)** | `/jelajah-data` ➔ `/jelajah-data/[id]` ➔ `/pengajuan-akses/tambah/[id]?serviceId=...` ➔ `/pengajuan-akses` | **Via Jelajah Data / Layanan Data**: Cari dataset, buka detail, klik **Ajukan Permohonan Akses LID** agar redirect otomatis mengisi & mengunci **Dataset** dan **Layanan yang Diminta**.<br>**Step 1**: Pilih Peran, Level Dataset, Nama Sistem, isi Tujuan, Dasar Kewenangan, Granularitas, Rentang Tanggal, Frekuensi, unggah PDF.<br>**Step 2**: Klik Finalisasi, unggah TTD Pemohon (tab Non BSRE), lalu kirim permohonan. | `#input-jelajah-search`<br>`#button-jelajah-card-detail-0`<br>`#button-jelajah-layanan-ajukan-akses-0`<br>`#button-pengajuan-form-peran-1`<br>`#button-pengajuan-form-level-0`<br>`#input-pengajuan-form-nama-sistem`<br>`#textarea-pengajuan-form-tujuan`<br>`#textarea-pengajuan-form-dasar-kewenangan`<br>`#button-pengajuan-form-date-range-trigger`<br>`#dokumen-pendukung-file-input`<br>`#button-pengajuan-form-next-step`<br>`#pengajuan-ttd-pemohon-file-input`<br>`#button-pengajuan-form-submit` | Permohonan akses (`POST /api/v1/lid-access-requests`) dan TTD Pemohon (`POST .../signature`) berhasil disimpan, lalu tampil di `/pengajuan-akses`. |
| **#7** | **Sekretariat SDI** | `/pemberian-akses` | Klik Verifikasi Kelayakan, isi catatan verifikator, lalu klik **Setujui • Teruskan ke Produsen**. | `#button-pemberian-akses-verifikasi-0`<br>`#textarea-verifikasi-catatan`<br>`#button-verifikasi-setujui` | Status Verifikasi SDI menjadi **"Layak (Disetujui SDI)"** dan diteruskan ke antrean Penyedia. |
| **#8** | **Penyedia (BRIN)** | `/pemberian-akses` | Klik Persetujuan Akhir, isi catatan, unggah TTD Produsen Data (Non BSRE), klik **Setujui & Terbitkan Kredensial BAST**, lalu verifikasi di Modal Rincian. | `#button-pemberian-akses-persetujuan-0`<br>`#textarea-persetujuan-catatan`<br>`#persetujuan-ttd-produsen-file-input`<br>`#button-persetujuan-setujui`<br>`#button-pemberian-akses-detail-0` | Tanda Tangan Produsen Data berstatus **"Sudah Ditandatangani"** (2/2 Tanda Tangan Selesai) dan BAST resmi diterbitkan. |

---

## 📊 OUTPUT PELAPORAN OTOMATIS
Setiap eksekusi otomatis membuat folder terstruktur di:
```text
reports/
├── dashboard.html                          # Dashboard utama (run terbaru + riwayat run)
└── runs/
    └── <CASE>_<YYYY-MM-DD>_<HH-mm-ss>/
        ├── report.html                     # Laporan HTML interaktif + screenshot lightbox
        ├── report.docx                     # Dokumen Word siap serah QA
        ├── report.md                       # Ringkasan Markdown
        ├── report.json                     # Data mentah terstruktur
        └── screenshots/                    # Evidence PNG setiap checkpoint
```
