# Aplikasi BBM Management

Aplikasi manajemen pembelian BBM untuk kendaraan operasional yang dibangun dengan React, TypeScript, TanStack Query, TanStack Router, TanStack Table, dan Supabase.

## ✨ Fitur

- 📊 **Dashboard** dengan statistik dan grafik lengkap
- 🚗 **Manajemen Kendaraan** - CRUD kendaraan operasional
- 👥 **Manajemen Pegawai** - CRUD data pegawai dengan NIP
- ⛽ **CRUD Pembelian BBM** - Form lengkap dengan validasi
- 📈 **Laporan** - Ringkasan bulanan, per kendaraan, dan per pegawai
- 🔍 **Filter dan Pencarian** - Tabel dengan sorting dan filtering
- 📱 **Responsive Design** - Mobile-friendly interface
- 🎨 **Modern UI** - Clean design dengan Tailwind CSS

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: TanStack Router
- **Table Management**: TanStack Table
- **Form Management**: React Hook Form + Zod validation
- **Database**: Supabase (PostgreSQL)
- **UI Components**: Custom components dengan Tailwind

## 🚀 Setup Aplikasi

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

**Opsi 1: Menggunakan folder `env` (Recommended)**
1. Edit file `env/config.env` dengan konfigurasi Supabase Anda
2. Jalankan script setup:
   ```bash
   # Windows
   env\setup-env.bat
   ```
3. Edit file `environment.env` dengan konfigurasi Supabase Anda
4. Rename file `environment.env` menjadi `.env`

**Opsi 2: Manual**
1. Copy file `env/config.env` ke root project sebagai `environment.env`
2. Edit file `environment.env` dengan konfigurasi Supabase Anda
3. Rename file `environment.env` menjadi `.env`

Isi dengan konfigurasi Supabase Anda:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_APP_NAME=BBM Management System
VITE_APP_VERSION=1.0.0
```

### 3. Setup Database

1. Buat project baru di [Supabase](https://supabase.com)
2. Copy dan jalankan script SQL dari file `database-fixed.sql` di SQL Editor Supabase
3. Pastikan semua tabel dan data sample sudah terbuat

### 4. Jalankan Aplikasi

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 📁 Struktur Project

```
src/
├── components/
│   ├── ui/           # Komponen UI dasar (Button, Input, Card, Loading)
│   ├── forms/        # Komponen form (FuelPurchaseForm, VehicleForm, EmployeeForm)
│   ├── tables/       # Komponen table (FuelPurchasesTable, VehiclesTable, EmployeesTable)
│   └── layout/       # Layout components (Navigation, Layout)
├── pages/
│   ├── dashboard/    # Dashboard utama dengan statistik
│   ├── purchases/    # Manajemen pembelian BBM
│   ├── vehicles/     # Manajemen kendaraan
│   ├── employees/    # Manajemen pegawai
│   └── reports/      # Laporan lengkap
├── hooks/            # Custom hooks untuk API calls dengan TanStack Query
├── services/         # API services untuk semua entitas
├── types/           # TypeScript types lengkap
├── utils/           # Utility functions (formatting, calculations)
├── lib/             # Konfigurasi library (Supabase, Query Client, Router, Schemas)
└── main.tsx         # Entry point dengan TanStack Query & Router
```

## 🗄 Database Schema

Aplikasi menggunakan 6 tabel utama dengan relasi yang tepat:

1. **vehicle_types** - Jenis kendaraan (Roda 2, Roda 4)
2. **vehicles** - Data kendaraan dengan BMN number dan nomor polisi
3. **employees** - Data pegawai dengan NIP (nullable untuk pegawai tanpa NIP)
4. **gas_stations** - Data SPBU dengan lokasi
5. **fuel_types** - Jenis BBM (Pertamax, Dexlite, Pertamina Dex)
6. **fuel_purchases** - Data pembelian BBM (tabel utama dengan relasi ke semua tabel)

### Views untuk Reporting:
- `monthly_fuel_summary` - Ringkasan per bulan
- `vehicle_fuel_summary` - Ringkasan per kendaraan
- `employee_fuel_summary` - Ringkasan per pegawai

## ✅ Fitur yang Sudah Dibuat

### 🎯 **Setup TanStack Lengkap**
- ✅ TanStack Query untuk state management
- ✅ TanStack Router untuk routing
- ✅ TanStack Table untuk tabel management
- ✅ Supabase integration dengan types lengkap
- ✅ React Hook Form + Zod validation

### 🎨 **Komponen UI Lengkap**
- ✅ Button dengan variants dan loading state
- ✅ Input dengan label dan error handling
- ✅ Select dengan options
- ✅ Card components (Header, Content, Title)
- ✅ Loading dan Error components
- ✅ Navigation dengan routing

### 📄 **Halaman Lengkap**
- ✅ Dashboard dengan statistik dan charts
- ✅ Tabel pembelian BBM dengan filter dan sorting
- ✅ Form pembelian BBM dengan validasi
- ✅ Tabel kendaraan dengan CRUD
- ✅ Form kendaraan dengan validasi
- ✅ Tabel pegawai dengan CRUD
- ✅ Form pegawai dengan validasi
- ✅ Halaman laporan dengan 3 jenis ringkasan

### 🔧 **API & Hooks**
- ✅ Services untuk semua entitas
- ✅ Custom hooks dengan TanStack Query
- ✅ Error handling dan loading states
- ✅ Optimistic updates
- ✅ Cache invalidation

### 🎛 **Fitur Tabel**
- ✅ Sorting pada semua kolom
- ✅ Filtering per kolom
- ✅ Global search
- ✅ Pagination
- ✅ Responsive design

### 📝 **Fitur Form**
- ✅ Validasi dengan Zod schema
- ✅ Auto-calculate total price
- ✅ Dropdown dengan data dari API
- ✅ Error handling
- ✅ Loading states

## 🚧 Yang Perlu Dikembangkan

- [ ] Implementasi delete functionality
- [ ] Export ke Excel/PDF
- [ ] Advanced filtering (date range, multiple filters)
- [ ] Charts dan grafik interaktif
- [ ] Bulk operations
- [ ] Audit trail
- [ ] User authentication
- [ ] Role-based access control

## 🛠 Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Preview build
npm run serve

# Test
npm run test

# Lint
npm run lint

# Format
npm run format
```

## 🔧 Troubleshooting

### Database Error
Jika mengalami error constraint violation:
1. Gunakan `database-cleanup.sql` untuk membersihkan database
2. Kemudian jalankan `database-fixed.sql`

### Environment Variables
Pastikan file `.env` sudah dibuat dan berisi:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Build Error
Jika ada error saat build:
```bash
npm run lint
npm run format
```

## 🤝 Contributing

1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

## 📄 License

MIT License

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.