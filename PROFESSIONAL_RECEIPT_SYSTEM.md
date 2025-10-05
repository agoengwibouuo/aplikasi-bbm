# 🧾 Sistem Kwitansi Profesional BBM Management

## 📋 **Overview**

Sistem kwitansi profesional telah berhasil dibuat untuk menghasilkan kwitansi BBM yang mirip dengan contoh PDF yang Anda berikan. Sistem ini menyediakan template profesional dengan fitur-fitur lengkap untuk mencetak dan mengunduh kwitansi.

## 🎯 **Fitur Utama**

### **1. Template Profesional**
- ✅ **Header Perusahaan** - Nama, alamat, telepon, email
- ✅ **Judul Kwitansi** - "KWITANSI PEMBELIAN BBM" dengan subtitle
- ✅ **Nomor Kwitansi** - Auto-generated dengan format unik
- ✅ **Tanggal Pembelian** - Format tanggal yang jelas
- ✅ **Informasi Lengkap** - Pegawai, kendaraan, SPBU, jenis BBM

### **2. Field yang Dapat Dikonfigurasi**
- ✅ **Tanggal** - Tampilkan/sembunyikan tanggal pembelian
- ✅ **Nomor Kwitansi** - Tampilkan/sembunyikan nomor kwitansi
- ✅ **Pegawai** - Informasi pegawai yang membeli
- ✅ **Kendaraan** - Detail kendaraan yang digunakan
- ✅ **SPBU** - Lokasi pengisian BBM
- ✅ **Jenis BBM** - Tipe bahan bakar yang dibeli
- ✅ **Jumlah Liter** - Volume BBM yang diisi
- ✅ **Harga per Liter** - Harga satuan BBM
- ✅ **Total Harga** - Total biaya pembelian
- ✅ **Terbilang** - Total harga dalam bentuk kata
- ✅ **Catatan** - Informasi tambahan
- ✅ **Tanda Tangan** - Area untuk signature

### **3. Fitur Cetak & Download**
- ✅ **Cetak Langsung** - Print langsung dari browser
- ✅ **Download PDF** - Unduh dalam format PDF
- ✅ **Multiple Copies** - Cetak beberapa salinan sekaligus
- ✅ **Preview Real-time** - Lihat preview sebelum cetak
- ✅ **Responsive Design** - Tampilan optimal di semua device

## 🏗️ **Struktur Komponen**

### **ProfessionalReceipt.tsx**
Komponen utama untuk menampilkan dan mencetak kwitansi profesional.

```typescript
interface ProfessionalReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: ProfessionalReceiptTemplate
  onClose?: () => void
  className?: string
}
```

**Fitur:**
- Preview kwitansi profesional
- Cetak langsung dengan format optimal
- Download PDF
- Multiple copies
- Responsive design

### **ProfessionalTemplateManager.tsx**
Manager untuk mengelola template kwitansi profesional.

```typescript
interface ProfessionalTemplateManagerProps {
  onSelectTemplate: (template: ProfessionalReceiptTemplate) => void
  defaultTemplateId?: string
  onSetDefaultTemplate: (templateId: string) => void
}
```

**Fitur:**
- Pilih template dari daftar yang tersedia
- Edit template sesuai kebutuhan
- Set template default
- Preview template

### **Template Profesional yang Tersedia**

#### **1. Template Profesional**
- Header lengkap dengan informasi perusahaan
- Semua field ditampilkan
- Footer dengan signature dan notes
- Format yang sangat profesional

#### **2. Template Sederhana**
- Header minimal
- Field penting saja
- Format yang clean dan simple
- Cocok untuk penggunaan sehari-hari

#### **3. Template Detail**
- Header dengan subtitle
- Semua field ditampilkan
- Footer dengan informasi lengkap
- Format yang sangat detail

## 🎨 **Format Kwitansi**

### **Header**
```
KWITANSI PEMBELIAN BBM
Bukti Pembayaran Bahan Bakar Minyak

PT. PERUSAHAAN ANDA
Jl. Alamat Perusahaan No. 123, Jakarta 12345
Telp: (021) 1234-5678
Email: info@perusahaan.com
```

### **Informasi Kwitansi**
```
Tanggal: 26 Juli 2024                    No. Kwitansi: BBM-20240726-001
```

### **Detail Pembelian**
```
Pegawai: Agung Nugroho
Kendaraan: Toyota Innova (B 1234 ABC)
SPBU: SPBU 4455105
Jenis BBM: Pertamax
Jumlah Liter: 25.5 L
Harga per Liter: Rp 14.500
Total Harga: Rp 369.750
Terbilang: Tiga ratus enam puluh sembilan ribu tujuh ratus lima puluh rupiah
```

### **Footer**
```
Terima kasih atas kepercayaan Anda

[Signature Area]
Petugas                    Penerima

Dicetak pada: 26 Juli 2024
```

## 🖨️ **Fitur Cetak**

### **Print Optimization**
- Format A4 yang optimal
- Margin yang sesuai untuk printer
- Font yang mudah dibaca
- Layout yang rapi dan profesional

### **CSS Print Styles**
```css
@media print {
  body { margin: 0; padding: 10px; }
  .receipt { max-width: none; border: none; }
}
```

### **Multiple Copies**
- Cetak hingga 10 salinan sekaligus
- Page break otomatis antar salinan
- Nomor salinan pada setiap copy

## 📱 **Responsive Design**

### **Desktop (lg+)**
- Layout full width
- Preview yang optimal
- Controls yang mudah diakses

### **Mobile (< lg)**
- Layout yang responsif
- Touch-friendly controls
- Preview yang tetap jelas

## 🔧 **Cara Penggunaan**

### **1. Dari Form Pembelian BBM**
1. Isi form pembelian BBM
2. Klik "Preview Kwitansi Profesional"
3. Pilih template yang diinginkan
4. Cetak atau download PDF

### **2. Dari Settings**
1. Buka halaman Settings
2. Pilih template dari ProfessionalTemplateManager
3. Edit informasi perusahaan
4. Preview kwitansi
5. Set sebagai template default

### **3. Dari Dashboard/Reports**
1. Pilih transaksi yang ingin dicetak
2. Klik tombol cetak kwitansi
3. Pilih template dan jumlah salinan
4. Cetak atau download

## 🎯 **Keunggulan Sistem**

### **1. Profesional**
- Format yang sangat profesional
- Layout yang rapi dan terstruktur
- Informasi lengkap dan jelas

### **2. Fleksibel**
- Template yang dapat dikustomisasi
- Field yang dapat diatur tampil/sembunyi
- Informasi perusahaan yang dapat diubah

### **3. User-Friendly**
- Preview real-time
- Controls yang mudah digunakan
- Responsive di semua device

### **4. Complete Solution**
- Cetak langsung dari browser
- Download PDF untuk arsip
- Multiple copies untuk distribusi
- Template management yang lengkap

## 🚀 **Implementasi**

Sistem kwitansi profesional telah terintegrasi dengan:

- ✅ **FuelPurchaseForm** - Preview dan cetak dari form
- ✅ **Settings** - Management template dan perusahaan
- ✅ **Dashboard** - Cetak dari summary
- ✅ **Reports** - Cetak dari laporan

## 📊 **Template Configuration**

Setiap template dapat dikonfigurasi dengan:

```typescript
interface ProfessionalReceiptTemplate {
  id: string
  name: string
  header: {
    title: string
    subtitle?: string
    companyInfo: {
      name: string
      address: string
      phone: string
      email?: string
    }
  }
  fields: {
    showDate: boolean
    showReceiptNumber: boolean
    showEmployee: boolean
    showVehicle: boolean
    showGasStation: boolean
    showFuelType: boolean
    showAmount: boolean
    showPrice: boolean
    showTotal: boolean
    showAmountInWords: boolean
    showNotes: boolean
    showSignature: boolean
  }
  footer: {
    signature?: string
    notes?: string
    printDate?: boolean
    receiptNumber?: string
  }
}
```

## 🎉 **Kesimpulan**

Sistem kwitansi profesional telah berhasil dibuat dengan fitur-fitur lengkap yang dapat menghasilkan kwitansi BBM yang profesional dan mirip dengan contoh PDF yang Anda berikan. Sistem ini menyediakan:

1. ✅ **Template Profesional** - Format yang sangat profesional
2. ✅ **Customizable** - Dapat disesuaikan dengan kebutuhan
3. ✅ **Print Ready** - Siap cetak dengan format optimal
4. ✅ **PDF Download** - Download untuk arsip digital
5. ✅ **Multiple Copies** - Cetak beberapa salinan sekaligus
6. ✅ **Responsive** - Optimal di semua device
7. ✅ **User Friendly** - Mudah digunakan dan dikelola

Sistem ini siap digunakan untuk menghasilkan kwitansi BBM yang profesional dan sesuai dengan standar perusahaan! 🚀
