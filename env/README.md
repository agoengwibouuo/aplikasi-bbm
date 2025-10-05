# Environment Configuration

Folder ini berisi konfigurasi environment untuk aplikasi BBM Management.

## File yang tersedia:

- `config.env` - File konfigurasi environment utama
- `env.template` - Template untuk membuat file environment
- `setup-env.bat` - Script Windows untuk copy environment file
- `setup-env.ps1` - Script PowerShell untuk copy environment file

## Cara menggunakan:

### Opsi 1: Menggunakan Script
1. Edit file `config.env` dengan konfigurasi Supabase Anda
2. Jalankan script `setup-env.bat`
3. Edit file `environment.env` dengan konfigurasi Supabase Anda
4. Rename file `environment.env` menjadi `.env`

### Opsi 2: Manual Copy
1. Edit file `config.env` dengan konfigurasi Supabase Anda
2. Copy file `config.env` ke root project sebagai `environment.env`
3. Edit file `environment.env` dengan konfigurasi Supabase Anda
4. Rename file `environment.env` menjadi `.env`

## Konfigurasi yang diperlukan:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_APP_NAME=BBM Management System
VITE_APP_VERSION=1.0.0
```

## Cara mendapatkan Supabase credentials:

1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project Anda
3. Pergi ke Settings > API
4. Copy:
   - Project URL sebagai `VITE_SUPABASE_URL`
   - anon/public key sebagai `VITE_SUPABASE_ANON_KEY`
