import { z } from 'zod'

// Schema untuk validasi form pembelian BBM
export const fuelPurchaseSchema = z.object({
  purchase_date: z.string().min(1, 'Tanggal pembelian harus diisi'),
  month: z.string().min(1, 'Bulan harus diisi'),
  vehicle_id: z.string().min(1, 'Kendaraan harus dipilih'),
  employee_id: z.string().min(1, 'Pegawai harus dipilih'),
  gas_station_id: z.string().min(1, 'SPBU harus dipilih'),
  fuel_type_id: z.string().min(1, 'Jenis BBM harus dipilih'),
  fuel_amount_liters: z.number().min(0.001, 'Jumlah liter harus lebih dari 0'),
  price_per_liter: z.number().min(1, 'Harga per liter harus lebih dari 0'),
  total_price: z.number().min(1, 'Total harga harus lebih dari 0'),
  amount_in_words: z.string().optional(),
  notes: z.string().optional(),
})

// Schema untuk validasi form kendaraan
export const vehicleSchema = z.object({
  bmn_number: z.string().min(1, 'Nomor BMN harus diisi'),
  vehicle_name: z.string().min(1, 'Nama kendaraan harus diisi'),
  license_plate: z.string().optional(),
  vehicle_type_id: z.string().min(1, 'Jenis kendaraan harus dipilih'),
  account_number: z.string().optional(),
  is_active: z.boolean().default(true),
})

// Schema untuk validasi form pegawai
export const employeeSchema = z.object({
  nip: z.string().optional(),
  full_name: z.string().min(1, 'Nama lengkap harus diisi'),
  position: z.string().optional(),
  is_active: z.boolean().default(true),
})

// Schema untuk validasi form SPBU
export const gasStationSchema = z.object({
  name: z.string().min(1, 'Nama SPBU harus diisi'),
  location: z.string().optional(),
  station_code: z.string().optional(),
  is_active: z.boolean().default(true),
})

// Schema untuk validasi form jenis BBM
export const fuelTypeSchema = z.object({
  name: z.string().min(1, 'Nama jenis BBM harus diisi'),
  description: z.string().optional(),
  is_active: z.boolean().default(true),
})

// Types untuk form data
export type FuelPurchaseFormData = z.infer<typeof fuelPurchaseSchema>
export type VehicleFormData = z.infer<typeof vehicleSchema>
export type EmployeeFormData = z.infer<typeof employeeSchema>
export type GasStationFormData = z.infer<typeof gasStationSchema>
export type FuelTypeFormData = z.infer<typeof fuelTypeSchema>
