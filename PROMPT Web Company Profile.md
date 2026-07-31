# PROMPT: Web Company Profile Astro - PT ARKA

Buatkan website company profile & investment landing page interaktif berbasis **Astro (v4/v5)** dan **Tailwind CSS** untuk **PT ARKA NAGA WULENG TANETE TIAN XIA**[cite: 1].

---

## 🎨 1. Branding & Visual Style
- **Nama Perusahaan**: PT ARKA NAGA WULENG TANETE TIAN XIA[cite: 1]
- **Proyek**: Pengelolaan Lahan Agroforestri Multistrata Lereng 60° Berbasis PLTS & Pompanisasi Vertikal (1.5 Ha, Sulawesi Selatan, Standar Proyek 2026)[cite: 1]
- **Nuansa Visual**: Eco-Tech Corporate, Sustainable Agriculture, dan Premium Investment-Grade.
- **Warna**:
  - Primary: Forest Emerald (`#0B4F2C` / `emerald-900` / `emerald-950`)
  - Accent: Amber Gold (`#D97706` / `amber-500`)
  - Neutral: Stone Off-White (`#F8FAF6` / `stone-50`) & Slate Gray

---

## 🏗️ 2. Struktur Navigasi & Halaman (Single-Page Scroll)

Buatkan komponen landing page modular dengan urutan seksi berikut:

1. **Header / Navbar**:
   - Logo "PT ARKA - NAGA WULENG TANETE TIAN XIA"[cite: 1]
   - Navigasi: Visi & Misi, Teknologi, Komoditas, Kemitraan, RAB, Rencana Kerja, Kontak.
   - Button CTA: "Ajukan Kemitraan".

2. **Hero Section**:
   - Headline: "Pengelolaan Lahan Agroforestri Multistrata Lereng 60° Berbasis PLTS Off-Grid & Pompanisasi Vertikal"[cite: 1].
   - Tagline: "Membangun masa depan rempah dunia dari akar yang kuat di Sulawesi Selatan."[cite: 1]
   - Badge Metrics: Kemiringan 60°[cite: 1], PLTS 5 kWp[cite: 1], Luas 1.5 Ha[cite: 1], Total Investasi Rp 271.7 Juta[cite: 1].
   - CTA: [Lihat Proposal Investasi] & [Eksplorasi Inovasi].

3. **Visi & Misi Section**:
   - Visi: "Menjadi Model Nasional Pengelolaan Lahan Lereng Berkelanjutan yang Mengintegrasikan Energi Terbarukan, Kesejahteraan Masyarakat Petani, dan Kualitas Rempah Dunia."[cite: 1]
   - 3 Pilar: Konservasi Lereng (mencegah erosi)[cite: 1], Sinergi Teknologi (PLTS & Pompa)[cite: 1], Kesejahteraan Sosial (Mitra BUMDes & Petani)[cite: 1].

4. **Inovasi Teknis (Tantangan vs Solusi)**:
   - Tantangan: Lereng 60° (risiko erosi) & Defisit Air di Ketinggian[cite: 1].
   - Solusi Teknis: PLTS Off-Grid 5 kWp (energi surya tanpa biaya BBM)[cite: 1] & Pompanisasi Vertikal (irigasi presisi)[cite: 1].

5. **Katalog Komoditas**:
   - Komoditas Utama (Fase 1): 
     - **Cabe Jamu**: Bahan baku farmasi & jamu, ekspor Asia/Eropa, tanaman merambat[cite: 1].
     - **Kapulaga India**: Rempah termahal ke-3 di dunia, iklim lereng lembab[cite: 1].
     - **Sereh Wangi**: Minyak atsiri, penahan erosi lereng, panen cepat 6–8 bulan[cite: 1].
   - Diversifikasi (Tahun ke-2): Durian Montong, Kopi & Pala, Jengkol, Kunyit[cite: 1].

6. **Model Kemitraan Tripartit**:
   - PT ARKA: Manajemen Profesional, Teknologi PLTS/Pompa, Akses Pasar Global[cite: 1].
   - BUMDes: Koordinasi Desa, Legalitas Lokal, Pengawasan Operasional[cite: 1].
   - Masyarakat Petani: Penyedia Lahan Lereng & Tenaga Ahli Budidaya Lokal[cite: 1].

7. **Tabel RAB (Rincian Anggaran Standar 2026)**:
   - Persiapan Lahan & Land Clearing (60°): Rp 25.000.000[cite: 1]
   - Sistem PLTS Off-Grid (5 kWp): Rp 65.000.000[cite: 1]
   - Sistem Pompanisasi Vertikal & Distribusi: Rp 45.000.000[cite: 1]
   - Bibit Utama (Cabe Jamu, Kapulaga, Sereh): Rp 35.000.000[cite: 1]
   - Bibit Tambahan (Durian, Kopi, Pala, Jengkol, Kunyit): Rp 15.000.000[cite: 1]
   - Pupuk Organik, Dasar & Nutrisi (Fase Awal): Rp 12.000.000[cite: 1]
   - Sarana Pendukung (Ajir, Pagar, Gudang Kecil): Rp 10.000.000[cite: 1]
   - Tenaga Kerja & Operasional (Tahun 1): Rp 40.000.000[cite: 1]
   - Biaya Tak Terduga (Contingency 10%): Rp 24.700.000[cite: 1]
   - **TOTAL NILAI INVESTASI**: Rp 271.700.000[cite: 1]

8. **Rencana Kerja Konsultan (Roadmap)**:
   - Tahap A: Feasibility Study (Studi kelayakan teknis, ekonomi, pasar).
   - Tahap B: Engineering Design (Master plan, peta kontur, layout irigasi, PLTS).
   - Tahap C: Financial Model (RAB, BoQ, cash flow 10 tahun, NPV, IRR, BEP).
   - Tahap D: Investor Package (Proposal investasi, executive summary, pitch deck).

9. **Footer & Form Kontak Investor**:
   - Form kirim pesan/diskusi kemitraan BUMDes & Investor.
   - Copyright © 2026 PT ARKA NAGA WULENG TANETE TIAN XIA[cite: 1].

---

## 💻 3. Persyaratan Teknis
- Gunakan struktur Astro modular (`src/components/` & `src/data/arkaData.ts`).
- Desain fully responsive (mobile, tablet, desktop) dengan animasi smooth hover dan styling Tailwind.
