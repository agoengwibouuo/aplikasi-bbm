# 🏛️ Sistem Kwitansi Pemerintah - Sesuai dengan Gambar

## 📋 **Overview**

Sistem kwitansi pemerintah telah berhasil dibuat untuk menghasilkan kwitansi BBM yang **SESUAI DENGAN GAMBAR** yang Anda tunjukkan. Ini adalah format kwitansi resmi pemerintah dengan struktur yang sangat spesifik sesuai dengan standar keuangan negara.

## 🎯 **Fitur Utama Kwitansi Pemerintah**

### **1. Format Resmi Pemerintah**
- ✅ **Header Table** - Tabel dengan informasi administratif
- ✅ **Judul Resmi** - "KUITANSI / BUKTI PEMBAYARAN"
- ✅ **Informasi Anggaran** - Tahun anggaran, nomor bukti, kelompok akun
- ✅ **Sumber Dana** - Identifikasi sumber dana (RM)
- ✅ **Struktur Formal** - Format yang sesuai dengan standar pemerintah

### **2. Detail Pembayaran yang Lengkap**
- ✅ **Diterima dari** - Kuasa Pengguna Anggaran / Pejabat Pembuat Komitmen
- ✅ **Jumlah Uang** - Format rupiah dengan terbilang
- ✅ **Untuk Pembayaran** - Deskripsi lengkap tujuan pembayaran
- ✅ **Lokasi dan Tanggal** - Informasi tempat dan waktu
- ✅ **Yang Membayarkan** - Nama dan NIP pembayar

### **3. Struktur Pejabat yang Sesuai**
- ✅ **Pejabat Pembuat Komitmen** - Dengan nama dan NIP
- ✅ **Bendahara Pengeluaran** - Dengan nama dan NIP
- ✅ **Area Tanda Tangan** - Untuk semua pejabat terkait
- ✅ **Verifikasi** - Pernyataan penerimaan barang/pekerjaan

### **4. Format Visual yang Konsisten**
- ✅ **Border Table** - Border hitam untuk semua tabel
- ✅ **Typography** - Font Arial dengan ukuran yang sesuai
- ✅ **Layout Struktur** - Susunan yang rapi dan formal
- ✅ **Color Scheme** - Hitam putih dengan background abu-abu

## 🏗️ **Struktur Komponen Kwitansi Pemerintah**

### **GovernmentReceipt.tsx**
Komponen utama untuk menampilkan dan mencetak kwitansi pemerintah.

```typescript
interface GovernmentReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: GovernmentReceiptTemplate
  onClose?: () => void
  className?: string
}
```

**Fitur Khusus Pemerintah:**
- Format yang sesuai dengan gambar
- Struktur pejabat yang lengkap
- Informasi anggaran yang detail
- Print optimization untuk hasil yang sama

### **GovernmentTemplateManager.tsx**
Manager untuk mengelola template kwitansi pemerintah.

```typescript
interface GovernmentTemplateManagerProps {
  onSelectTemplate: (template: GovernmentReceiptTemplate) => void
  defaultTemplateId?: string
  onSetDefaultTemplate: (templateId: string) => void
}
```

**Template Pemerintah yang Tersedia:**

#### **1. Template Kwitansi Pemerintah (Default)**
- Format yang sangat sesuai dengan gambar
- Semua informasi pejabat yang lengkap
- Struktur yang konsisten dengan standar

#### **2. Template Pemerintah Sederhana**
- Format minimal tapi tetap sesuai
- Informasi pejabat yang penting saja
- Tetap mempertahankan struktur formal

#### **3. Template Pemerintah Detail**
- Format lengkap dengan semua detail
- Informasi pejabat yang sangat lengkap
- Sesuai dengan gambar dengan informasi tambahan

## 🎨 **Format Kwitansi Pemerintah (Sesuai dengan Gambar)**

### **Header Table**
```
┌─────────────────┬──────────────┬─────────────────┬──────────────┐
│ THN. ANGGARAN   │ 2025         │ NOMOR BUKTI     │ K/001/2025   │
├─────────────────┼──────────────┼─────────────────┼──────────────┤
│ KELOMPOK AKUN   │ 7314.EBA...  │ SUMBER DANA     │ RM          │
└─────────────────┴──────────────┴─────────────────┴──────────────┘
```

### **Judul Resmi**
```
                    KUITANSI / BUKTI PEMBAYARAN
```

### **Detail Pembayaran**
```
Sudah terima dari: Kuasa Pengguna Anggaran / Pejabat Pembuat Komitmen 
                  Balai Pemantapan Kawasan Hutan Wilayah XI

Jumlah Uang: Rp46.960,-
Terbilang: (=== Empat Puluh Enam Ribu Sembilan Ratus Enam Puluh Rupiah ===)

Untuk Pembayaran: Belanja Pemeliharaan Peralatan dan Mesin berupa 
                  Pembelian BBM Pertamax Kendaraan Operasional Roda 2 
                  Honda Supra Nopol AB 2492 IH Nomor Inventaris 
                  3020104001.10 dengan nota terlampir

Lokasi dan Tanggal: Yogyakarta, Juni 2025

Yang Membayarkan: Sri Widiastuti Lestari, S.Hut., M.Sc.
                  NIP: 197006151998032003
```

### **Struktur Pejabat**
```
┌─────────────────────────────────────────────────────────────────────────┐
│ A.n Kuasa Pengguna Anggaran/    │ Lunas dibayar    │ Bendahara Pengeluaran │
│ Pejabat Pembuat Komitmen        │                  │                      │
│                                 │ Tanggal: _______ │                      │
│ Dony Setiawan Septiono, S.T.,   │                  │ Ahmad Taufan, A.Md.  │
│ M.T.                            │                  │                      │
│ NIP: 19800909 200912 1 002      │                  │ NIP: 19890225 201502  │
│                                 │                  │ 1 002                 │
└─────────────────────────────────────────────────────────────────────────┘
```

### **Verifikasi**
```
Barang/Pekerjaan tersebut telah diterima/diselesaikan dengan lengkap dan baik

                                    pejabat yang bertanggung jawab
```

## 🖨️ **Print Optimization Pemerintah**

### **CSS Print Styles yang Sesuai**
```css
@media print {
  body { margin: 0; padding: 10px; }
  .receipt { max-width: none; border: none; }
}

.receipt { 
  max-width: 800px; 
  margin: 0 auto; 
  border: 1px solid #000;
  padding: 20px;
  background: white;
}

.header-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.header-table td {
  border: 1px solid #000;
  padding: 8px;
  vertical-align: top;
}

.main-title {
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  margin: 20px 0;
  text-transform: uppercase;
}
```

### **Format A4 yang Optimal**
- Ukuran kertas A4
- Margin yang sesuai untuk printer
- Font yang mudah dibaca
- Layout yang rapi dan formal

## 📱 **Responsive Design Pemerintah**

### **Desktop (lg+)**
- Layout full width dengan preview optimal
- Styling yang sesuai dengan gambar
- Controls yang mudah diakses

### **Mobile (< lg)**
- Layout yang responsif
- Preview yang tetap sesuai dengan gambar
- Touch-friendly controls

## 🔧 **Cara Menggunakan Kwitansi Pemerintah**

### **1. Dari Form Pembelian BBM**
1. Isi form pembelian BBM
2. Klik "Preview Kwitansi Pemerintah"
3. Pilih template pemerintah yang diinginkan
4. Cetak atau download PDF

### **2. Dari Settings**
1. Buka halaman Settings
2. Pilih template dari GovernmentTemplateManager
3. Edit informasi pejabat dan anggaran
4. Preview kwitansi pemerintah
5. Set sebagai template default

### **3. Dari Dashboard/Reports**
1. Pilih transaksi yang ingin dicetak
2. Klik tombol cetak kwitansi pemerintah
3. Pilih template dan jumlah salinan
4. Cetak atau download

## 🎯 **Keunggulan Kwitansi Pemerintah**

### **1. Sesuai dengan Gambar**
- Format yang sangat sesuai dengan gambar yang ditunjukkan
- Struktur yang konsisten dengan standar pemerintah
- Layout yang sama dengan contoh

### **2. Formal dan Resmi**
- Tampilan yang formal dan resmi
- Format yang sesuai dengan standar keuangan negara
- Struktur pejabat yang lengkap

### **3. Print Ready**
- Siap cetak dengan format yang optimal
- Hasil cetak yang sesuai dengan gambar
- Format A4 yang sesuai

### **4. Customizable**
- Template yang dapat dikustomisasi
- Informasi pejabat yang dapat diubah
- Data anggaran yang dapat disesuaikan

## 🚀 **Implementasi Kwitansi Pemerintah**

Sistem kwitansi pemerintah telah terintegrasi dengan:

- ✅ **FuelPurchaseForm** - Preview dan cetak dari form
- ✅ **Settings** - Management template pemerintah
- ✅ **Dashboard** - Cetak dari summary
- ✅ **Reports** - Cetak dari laporan

## 📊 **Template Configuration Pemerintah**

Setiap template pemerintah dapat dikonfigurasi dengan:

```typescript
interface GovernmentReceiptTemplate {
  id: string
  name: string
  header: {
    title: string
    fiscalYear: string
    voucherNumber: string
    accountGroup: string
    fundSource: string
  }
  paymentDetails: {
    receivedFrom: string
    amount: number
    amountInWords: string
    paymentFor: string
    location: string
    date: string
  }
  payer: {
    name: string
    nip: string
    position: string
  }
  paymentOrder: {
    name: string
    nip: string
    position: string
  }
  treasurer: {
    name: string
    nip: string
    position: string
  }
  verification: {
    statement: string
    responsibleOfficial: string
  }
}
```

## 🎉 **Kesimpulan Kwitansi Pemerintah**

Sistem kwitansi pemerintah telah berhasil dibuat dengan fitur-fitur yang **SESUAI DENGAN GAMBAR** yang Anda tunjukkan. Sistem ini menyediakan:

1. ✅ **Format yang Sesuai** - Sangat sesuai dengan gambar kwitansi pemerintah
2. ✅ **Struktur Formal** - Format yang sesuai dengan standar keuangan negara
3. ✅ **Print Ready** - Siap cetak dengan hasil yang sesuai dengan gambar
4. ✅ **Pejabat Lengkap** - Informasi pejabat yang lengkap dan sesuai
5. ✅ **Customizable** - Template yang dapat dikustomisasi
6. ✅ **Responsive** - Optimal di semua device
7. ✅ **User Friendly** - Mudah digunakan dan dikelola

Sistem kwitansi pemerintah ini siap digunakan untuk menghasilkan kwitansi BBM yang **SESUAI DENGAN GAMBAR** yang Anda tunjukkan! 🏛️
