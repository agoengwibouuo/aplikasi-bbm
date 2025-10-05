import { Database } from '../lib/supabase'

// Base types from Supabase
export type VehicleType = Database['public']['Tables']['vehicle_types']['Row']
export type Vehicle = Database['public']['Tables']['vehicles']['Row']
export type Employee = Database['public']['Tables']['employees']['Row']
export type GasStation = Database['public']['Tables']['gas_stations']['Row']
export type FuelType = Database['public']['Tables']['fuel_types']['Row']
export type FuelPurchase = Database['public']['Tables']['fuel_purchases']['Row']

// Insert types
export type VehicleTypeInsert = Database['public']['Tables']['vehicle_types']['Insert']
export type VehicleInsert = Database['public']['Tables']['vehicles']['Insert']
export type EmployeeInsert = Database['public']['Tables']['employees']['Insert']
export type GasStationInsert = Database['public']['Tables']['gas_stations']['Insert']
export type FuelTypeInsert = Database['public']['Tables']['fuel_types']['Insert']
export type FuelPurchaseInsert = Database['public']['Tables']['fuel_purchases']['Insert']

// Update types
export type VehicleTypeUpdate = Database['public']['Tables']['vehicle_types']['Update']
export type VehicleUpdate = Database['public']['Tables']['vehicles']['Update']
export type EmployeeUpdate = Database['public']['Tables']['employees']['Update']
export type GasStationUpdate = Database['public']['Tables']['gas_stations']['Update']
export type FuelTypeUpdate = Database['public']['Tables']['fuel_types']['Update']
export type FuelPurchaseUpdate = Database['public']['Tables']['fuel_purchases']['Update']

// View types
export type MonthlyFuelSummary = Database['public']['Views']['monthly_fuel_summary']['Row']
export type VehicleFuelSummary = Database['public']['Views']['vehicle_fuel_summary']['Row']
export type EmployeeFuelSummary = Database['public']['Views']['employee_fuel_summary']['Row']

// Extended types with relations
export interface FuelPurchaseWithRelations extends FuelPurchase {
  vehicle: Vehicle & {
    vehicle_type: VehicleType
  }
  employee: Employee
  gas_station: GasStation
  fuel_type: FuelType
}

export interface VehicleWithType extends Vehicle {
  vehicle_type: VehicleType
}

// Form types
export interface FuelPurchaseFormData {
  purchase_date: string
  month: string
  vehicle_id: string
  employee_id: string
  gas_station_id: string
  fuel_type_id: string
  fuel_amount_liters: number
  price_per_liter: number
  total_price: number
  amount_in_words?: string
  notes?: string
}

export interface VehicleFormData {
  bmn_number: string
  vehicle_name: string
  license_plate?: string
  vehicle_type_id: string
  account_number?: string
  is_active: boolean
}

export interface EmployeeFormData {
  nip?: string
  full_name: string
  position?: string
  is_active: boolean
}

export interface GasStationFormData {
  name: string
  location?: string
  station_code?: string
  is_active: boolean
}

export interface FuelTypeFormData {
  name: string
  description?: string
  is_active: boolean
}

// API Response types
export interface ApiResponse<T> {
  data: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  limit: number
  totalPages: number
}

// Filter types
export interface FuelPurchaseFilters {
  vehicle_id?: string
  employee_id?: string
  gas_station_id?: string
  fuel_type_id?: string
  month?: string
  date_from?: string
  date_to?: string
  search?: string
}

export interface VehicleFilters {
  vehicle_type_id?: string
  is_active?: boolean
  search?: string
}

export interface EmployeeFilters {
  is_active?: boolean
  search?: string
}

// Chart data types
export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string | string[]
  }[]
}

export interface DashboardStats {
  totalPurchases: number
  totalLiters: number
  totalCost: number
  averagePricePerLiter: number
  topVehicle: VehicleFuelSummary | null
  monthlyTrend: MonthlyFuelSummary[]
}

// Navigation types
export interface NavItem {
  title: string
  href: string
  icon?: string
  children?: NavItem[]
}

// Table column types
export interface TableColumn<T> {
  key: keyof T
  title: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: T) => React.ReactNode
}

// Error types
export interface AppError {
  message: string
  code?: string
  details?: any
}
