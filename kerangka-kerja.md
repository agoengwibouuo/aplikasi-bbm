# Kerangka Kerja Aplikasi BBM Management

## 1. Overview Aplikasi
Aplikasi manajemen pembelian BBM untuk kendaraan operasional dengan fitur CRUD lengkap, reporting, dan dashboard analytics.

## 2. Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Routing**: TanStack Router
- **Table Management**: TanStack Table
- **Form Management**: React Hook Form + Zod validation
- **Database**: Supabase (PostgreSQL)
- **UI Components**: Custom components dengan Tailwind

## 3. Database Schema

### Tabel Utama:
1. **vehicles** - Data kendaraan
2. **employees** - Data pegawai
3. **fuel_purchases** - Data pembelian BBM
4. **gas_stations** - Data SPBU
5. **fuel_types** - Jenis BBM

### Relasi:
- fuel_purchases → vehicles (many-to-one)
- fuel_purchases → employees (many-to-one)
- fuel_purchases → gas_stations (many-to-one)
- fuel_purchases → fuel_types (many-to-one)

## 4. Struktur Folder
```
src/
├── components/
│   ├── ui/           # Komponen UI dasar
│   ├── forms/        # Komponen form
│   ├── tables/       # Komponen table
│   └── layout/       # Layout components
├── pages/
│   ├── dashboard/    # Dashboard utama
│   ├── purchases/    # Manajemen pembelian
│   ├── vehicles/     # Manajemen kendaraan
│   ├── employees/    # Manajemen pegawai
│   └── reports/      # Laporan
├── hooks/            # Custom hooks
├── services/         # API services
├── types/           # TypeScript types
├── utils/           # Utility functions
└── lib/             # Konfigurasi library
```

## 5. Fitur Utama

### Dashboard
- Overview total pembelian per bulan
- Grafik konsumsi BBM per kendaraan
- Statistik pengeluaran BBM
- Top 5 kendaraan dengan konsumsi tertinggi

### Manajemen Pembelian BBM
- Form input pembelian baru
- Tabel daftar pembelian dengan filter dan sorting
- Edit/Update pembelian
- Delete pembelian dengan konfirmasi

### Manajemen Kendaraan
- CRUD data kendaraan
- Informasi detail kendaraan (nomor BMN, jenis, dll)
- History pembelian per kendaraan

### Manajemen Pegawai
- CRUD data pegawai
- Informasi NIP dan detail pegawai
- History pembelian per pegawai

### Laporan
- Laporan pembelian per periode
- Laporan per kendaraan
- Laporan per pegawai
- Export ke Excel/PDF

## 6. Routing Structure
```
/                    # Dashboard
/purchases           # Daftar pembelian
/purchases/new       # Form pembelian baru
/purchases/:id/edit  # Edit pembelian
/vehicles            # Daftar kendaraan
/vehicles/new        # Form kendaraan baru
/vehicles/:id/edit   # Edit kendaraan
/employees           # Daftar pegawai
/employees/new       # Form pegawai baru
/employees/:id/edit  # Edit pegawai
/reports             # Laporan
```

## 7. State Management
- TanStack Query untuk server state
- React Hook Form untuk form state
- Local state dengan useState untuk UI state

## 8. Validation
- Zod schema untuk validasi form
- Client-side validation
- Server-side validation

## 9. Styling & UI
- Tailwind CSS untuk styling
- Responsive design
- Dark/Light mode support
- Custom component library

## 10. Performance
- Code splitting dengan lazy loading
- Memoization untuk komponen yang sering re-render
- Optimistic updates untuk UX yang lebih baik
- Pagination untuk tabel besar

## 11. Security
- Input sanitization
- SQL injection prevention
- Role-based access control (jika diperlukan)

## 12. Testing
- Unit tests untuk utility functions
- Integration tests untuk API
- E2E tests untuk critical flows

## 13. Deployment
- Build optimization
- Environment configuration
- Database migration scripts
- CI/CD pipeline setup
