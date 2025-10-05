import { supabase } from '../lib/supabase'
import type {
  Vehicle,
  VehicleInsert,
  VehicleUpdate,
  Employee,
  EmployeeInsert,
  EmployeeUpdate,
  GasStation,
  GasStationInsert,
  GasStationUpdate,
  FuelType,
  FuelTypeInsert,
  FuelTypeUpdate,
  FuelPurchase,
  FuelPurchaseInsert,
  FuelPurchaseUpdate,
  FuelPurchaseWithRelations,
  VehicleWithType,
  MonthlyFuelSummary,
  VehicleFuelSummary,
  EmployeeFuelSummary,
  FuelPurchaseFilters,
  VehicleFilters,
  EmployeeFilters,
  PaginatedResponse,
} from '../types'

// Vehicle Services
export const vehicleService = {
  async getAll(filters?: VehicleFilters): Promise<VehicleWithType[]> {
    let query = supabase
      .from('vehicles')
      .select(`
        *,
        vehicle_type:vehicle_types(*)
      `)
      .eq('is_active', true)

    if (filters?.vehicle_type_id) {
      query = query.eq('vehicle_type_id', filters.vehicle_type_id)
    }

    if (filters?.search) {
      query = query.or(`vehicle_name.ilike.%${filters.search}%,license_plate.ilike.%${filters.search}%,bmn_number.ilike.%${filters.search}%`)
    }

    const { data, error } = await query.order('vehicle_name')

    if (error) throw error
    return data || []
  },

  async getById(id: string): Promise<VehicleWithType | null> {
    const { data, error } = await supabase
      .from('vehicles')
      .select(`
        *,
        vehicle_type:vehicle_types(*)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async create(vehicle: VehicleInsert): Promise<Vehicle> {
    const { data, error } = await supabase
      .from('vehicles')
      .insert(vehicle)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async update(id: string, vehicle: VehicleUpdate): Promise<Vehicle> {
    const { data, error } = await supabase
      .from('vehicles')
      .update(vehicle)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('vehicles')
      .update({ is_active: false })
      .eq('id', id)

    if (error) throw error
  },
}

// Employee Services
export const employeeService = {
  async getAll(filters?: EmployeeFilters): Promise<Employee[]> {
    let query = supabase
      .from('employees')
      .select('*')
      .eq('is_active', true)

    if (filters?.search) {
      query = query.or(`full_name.ilike.%${filters.search}%,nip.ilike.%${filters.search}%`)
    }

    const { data, error } = await query.order('full_name')

    if (error) throw error
    return data || []
  },

  async getById(id: string): Promise<Employee | null> {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async create(employee: EmployeeInsert): Promise<Employee> {
    const { data, error } = await supabase
      .from('employees')
      .insert(employee)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async update(id: string, employee: EmployeeUpdate): Promise<Employee> {
    const { data, error } = await supabase
      .from('employees')
      .update(employee)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('employees')
      .update({ is_active: false })
      .eq('id', id)

    if (error) throw error
  },
}

// Gas Station Services
export const gasStationService = {
  async getAll(): Promise<GasStation[]> {
    const { data, error } = await supabase
      .from('gas_stations')
      .select('*')
      .eq('is_active', true)
      .order('name')

    if (error) throw error
    return data || []
  },

  async getById(id: string): Promise<GasStation | null> {
    const { data, error } = await supabase
      .from('gas_stations')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async create(gasStation: GasStationInsert): Promise<GasStation> {
    const { data, error } = await supabase
      .from('gas_stations')
      .insert(gasStation)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async update(id: string, gasStation: GasStationUpdate): Promise<GasStation> {
    const { data, error } = await supabase
      .from('gas_stations')
      .update(gasStation)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('gas_stations')
      .update({ is_active: false })
      .eq('id', id)

    if (error) throw error
  },
}

// Fuel Type Services
export const fuelTypeService = {
  async getAll(): Promise<FuelType[]> {
    const { data, error } = await supabase
      .from('fuel_types')
      .select('*')
      .eq('is_active', true)
      .order('name')

    if (error) throw error
    return data || []
  },

  async getById(id: string): Promise<FuelType | null> {
    const { data, error } = await supabase
      .from('fuel_types')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async create(fuelType: FuelTypeInsert): Promise<FuelType> {
    const { data, error } = await supabase
      .from('fuel_types')
      .insert(fuelType)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async update(id: string, fuelType: FuelTypeUpdate): Promise<FuelType> {
    const { data, error } = await supabase
      .from('fuel_types')
      .update(fuelType)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('fuel_types')
      .update({ is_active: false })
      .eq('id', id)

    if (error) throw error
  },
}

// Fuel Purchase Services
export const fuelPurchaseService = {
  async getAll(filters?: FuelPurchaseFilters): Promise<FuelPurchaseWithRelations[]> {
    let query = supabase
      .from('fuel_purchases')
      .select(`
        *,
        vehicle:vehicles(
          *,
          vehicle_type:vehicle_types(*)
        ),
        employee:employees(*),
        gas_station:gas_stations(*),
        fuel_type:fuel_types(*)
      `)

    if (filters?.vehicle_id) {
      query = query.eq('vehicle_id', filters.vehicle_id)
    }

    if (filters?.employee_id) {
      query = query.eq('employee_id', filters.employee_id)
    }

    if (filters?.gas_station_id) {
      query = query.eq('gas_station_id', filters.gas_station_id)
    }

    if (filters?.fuel_type_id) {
      query = query.eq('fuel_type_id', filters.fuel_type_id)
    }

    if (filters?.month) {
      query = query.eq('month', filters.month)
    }

    if (filters?.date_from) {
      query = query.gte('purchase_date', filters.date_from)
    }

    if (filters?.date_to) {
      query = query.lte('purchase_date', filters.date_to)
    }

    const { data, error } = await query.order('purchase_date', { ascending: false })

    if (error) throw error
    return data || []
  },

  async getById(id: string): Promise<FuelPurchaseWithRelations | null> {
    const { data, error } = await supabase
      .from('fuel_purchases')
      .select(`
        *,
        vehicle:vehicles(
          *,
          vehicle_type:vehicle_types(*)
        ),
        employee:employees(*),
        gas_station:gas_stations(*),
        fuel_type:fuel_types(*)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async create(fuelPurchase: FuelPurchaseInsert): Promise<FuelPurchase> {
    const { data, error } = await supabase
      .from('fuel_purchases')
      .insert(fuelPurchase)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async update(id: string, fuelPurchase: FuelPurchaseUpdate): Promise<FuelPurchase> {
    const { data, error } = await supabase
      .from('fuel_purchases')
      .update(fuelPurchase)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('fuel_purchases')
      .delete()
      .eq('id', id)

    if (error) throw error
  },
}

// Report Services
export const reportService = {
  async getMonthlySummary(): Promise<MonthlyFuelSummary[]> {
    const { data, error } = await supabase
      .from('monthly_fuel_summary')
      .select('*')
      .order('month')

    if (error) throw error
    return data || []
  },

  async getVehicleSummary(): Promise<VehicleFuelSummary[]> {
    const { data, error } = await supabase
      .from('vehicle_fuel_summary')
      .select('*')
      .order('total_cost', { ascending: false })

    if (error) throw error
    return data || []
  },

  async getEmployeeSummary(): Promise<EmployeeFuelSummary[]> {
    const { data, error } = await supabase
      .from('employee_fuel_summary')
      .select('*')
      .order('total_cost', { ascending: false })

    if (error) throw error
    return data || []
  },
}
