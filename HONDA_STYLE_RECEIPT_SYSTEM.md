# 🏍️ Sistem Kwitansi Honda Style - Mirip dengan Contoh PDF

## 📋 **Overview**

Sistem kwitansi Honda Style telah berhasil dibuat untuk menghasilkan kwitansi BBM yang **MIRIP DENGAN CONTOH PDF** yang Anda berikan. Sistem ini dirancang khusus untuk meniru format dan gaya dari kwitansi Honda Supra dengan nomor polisi AB 2492 IH.

## 🎯 **Fitur Utama Honda Style**

### **1. Format yang Mirip dengan PDF**
- ✅ **Header Profesional** - Judul besar dengan spacing yang tepat
- ✅ **Border Kuat** - Border 2px solid hitam seperti PDF
- ✅ **Typography** - Font Arial dengan ukuran yang sesuai
- ✅ **Layout Struktur** - Susunan yang rapi dan terorganisir
- ✅ **Color Scheme** - Hitam putih dengan aksen abu-abu

### **2. Elemen Visual yang Sesuai**
- ✅ **Title Uppercase** - "KWITANSI PEMBELIAN BBM" dengan letter-spacing
- ✅ **Subtitle Italic** - "Bukti Pembayaran Bahan Bakar Minyak"
- ✅ **Company Info** - Informasi perusahaan yang jelas
- ✅ **Receipt Info** - Tanggal dan nomor kwitansi dengan border bawah
- ✅ **Detail Rows** - Baris detail dengan border dotted
- ✅ **Total Section** - Area total dengan background abu-abu
- ✅ **Signature Area** - Area tanda tangan dengan garis

### **3. Styling yang Konsisten**
- ✅ **Border Styles** - Border solid untuk header, dotted untuk detail
- ✅ **Padding & Margin** - Spacing yang konsisten
- ✅ **Font Weights** - Bold untuk label, normal untuk value
- ✅ **Background Colors** - Background abu-abu untuk total dan highlight
- ✅ **Text Alignment** - Left untuk label, right untuk value

## 🏗️ **Struktur Komponen Honda Style**

### **HondaStyleReceipt.tsx**
Komponen utama untuk menampilkan dan mencetak kwitansi Honda Style.

```typescript
interface HondaStyleReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: HondaStyleTemplate
  onClose?: () => void
  className?: string
}
```

**Fitur Khusus Honda Style:**
- Format yang mirip dengan PDF Honda Supra
- Styling yang konsisten dengan contoh
- Print optimization untuk hasil yang sama
- Preview yang akurat

### **HondaStyleTemplateManager.tsx**
Manager untuk mengelola template Honda Style.

```typescript
interface HondaStyleTemplateManagerProps {
  onSelectTemplate: (template: HondaStyleTemplate) => void
  defaultTemplateId?: string
  onSetDefaultTemplate: (templateId: string) => void
}
```

**Template Honda Style yang Tersedia:**

#### **1. Template Honda Style (Default)**
- Format yang sangat mirip dengan PDF
- Semua elemen visual yang sesuai
- Styling yang konsisten

#### **2. Template Honda Sederhana**
- Format minimal tapi tetap mirip
- Elemen penting saja
- Tetap mempertahankan gaya Honda

#### **3. Template Honda Detail**
- Format lengkap dengan semua detail
- Styling yang sangat detail
- Mirip dengan PDF dengan informasi tambahan

## 🎨 **Format Kwitansi Honda Style**

### **Header (Mirip dengan PDF)**
```
KWITANSI PEMBELIAN BBM
Bukti Pembayaran Bahan Bakar Minyak

PT. PERUSAHAAN ANDA
Jl. Alamat Perusahaan No. 123, Jakarta 12345
Telp: (021) 1234-5678
Email: info@perusahaan.com
```

### **Receipt Info (Dengan Border Bawah)**
```
Tanggal: 26 Juli 2024                    No. Kwitansi: BBM-20240726-001
────────────────────────────────────────────────────────────────────────
```

### **Detail Pembelian (Dengan Border Dotted)**
```
Pegawai: ──────────────────────────────────────────────── Agung Nugroho
Kendaraan: ──────────────────────────────────────── Toyota Innova
SPBU: ──────────────────────────────────────────────── SPBU 4455105
Jenis BBM: ──────────────────────────────────────────────── Pertamax
Jumlah Liter: ──────────────────────────────────────────────── 25.5 L
Harga per Liter: ──────────────────────────────────────── Rp 14.500
```

### **Total Section (Dengan Background Abu-abu)**
```
┌─────────────────────────────────────────────────────────────────────────┐
│ Total Liter: ──────────────────────────────────────────────── 25.5 L    │
│ Total Harga: ──────────────────────────────────────────── Rp 369.750    │
│                                                                         │
│ Terbilang: Tiga ratus enam puluh sembilan ribu tujuh ratus lima puluh  │
│ rupiah                                                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

### **Footer (Dengan Signature Area)**
```
Terima kasih atas kepercayaan Anda

                    ──────────────────    ──────────────────
                    Petugas                Penerima

Dicetak pada: 26 Juli 2024
```

## 🖨️ **Print Optimization Honda Style**

### **CSS Print Styles yang Sesuai**
```css
@media print {
  body { margin: 0; padding: 10px; }
  .receipt { max-width: none; border: none; }
}

.receipt { 
  max-width: 800px; 
  margin: 0 auto; 
  border: 2px solid #000;
  padding: 30px;
  background: white;
}

.title { 
  font-size: 28px; 
  font-weight: bold; 
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #000;
}

.detail-row { 
  border-bottom: 1px dotted #666;
  font-size: 16px;
}

.total { 
  border-top: 3px solid #000; 
  background: #f8f8f8;
  padding: 20px;
  border-radius: 5px;
}
```

### **Format A4 yang Optimal**
- Ukuran kertas A4
- Margin yang sesuai untuk printer
- Font yang mudah dibaca
- Layout yang rapi dan profesional

## 📱 **Responsive Design Honda Style**

### **Desktop (lg+)**
- Layout full width dengan preview optimal
- Styling yang sesuai dengan PDF
- Controls yang mudah diakses

### **Mobile (< lg)**
- Layout yang responsif
- Preview yang tetap mirip dengan PDF
- Touch-friendly controls

## 🔧 **Cara Menggunakan Honda Style**

### **1. Dari Form Pembelian BBM**
1. Isi form pembelian BBM
2. Klik "Preview Kwitansi Honda Style"
3. Pilih template Honda Style yang diinginkan
4. Cetak atau download PDF

### **2. Dari Settings**
1. Buka halaman Settings
2. Pilih template dari HondaStyleTemplateManager
3. Edit informasi perusahaan
4. Preview kwitansi Honda Style
5. Set sebagai template default

### **3. Dari Dashboard/Reports**
1. Pilih transaksi yang ingin dicetak
2. Klik tombol cetak kwitansi Honda Style
3. Pilih template dan jumlah salinan
4. Cetak atau download

## 🎯 **Keunggulan Honda Style**

### **1. Mirip dengan PDF**
- Format yang sangat mirip dengan contoh PDF
- Styling yang konsisten dengan Honda Supra
- Layout yang sama dengan contoh

### **2. Professional Look**
- Tampilan yang profesional dan rapi
- Format yang sesuai dengan standar
- Styling yang konsisten

### **3. Print Ready**
- Siap cetak dengan format yang optimal
- Hasil cetak yang mirip dengan PDF
- Format A4 yang sesuai

### **4. Customizable**
- Template yang dapat dikustomisasi
- Informasi perusahaan yang dapat diubah
- Field yang dapat diatur tampil/sembunyi

## 🚀 **Implementasi Honda Style**

Sistem kwitansi Honda Style telah terintegrasi dengan:

- ✅ **FuelPurchaseForm** - Preview dan cetak dari form
- ✅ **Settings** - Management template Honda Style
- ✅ **Dashboard** - Cetak dari summary
- ✅ **Reports** - Cetak dari laporan

## 📊 **Template Configuration Honda Style**

Setiap template Honda Style dapat dikonfigurasi dengan:

```typescript
interface HondaStyleTemplate {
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

## 🎉 **Kesimpulan Honda Style**

Sistem kwitansi Honda Style telah berhasil dibuat dengan fitur-fitur yang **MIRIP DENGAN CONTOH PDF** yang Anda berikan. Sistem ini menyediakan:

1. ✅ **Format yang Mirip** - Sangat mirip dengan contoh PDF Honda Supra
2. ✅ **Styling yang Konsisten** - Border, font, dan layout yang sesuai
3. ✅ **Print Ready** - Siap cetak dengan hasil yang mirip dengan PDF
4. ✅ **Professional Look** - Tampilan yang profesional dan rapi
5. ✅ **Customizable** - Dapat disesuaikan dengan kebutuhan
6. ✅ **Responsive** - Optimal di semua device
7. ✅ **User Friendly** - Mudah digunakan dan dikelola

Sistem Honda Style ini siap digunakan untuk menghasilkan kwitansi BBM yang **MIRIP DENGAN CONTOH PDF** Honda Supra yang Anda berikan! 🏍️
