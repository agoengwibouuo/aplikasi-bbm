import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import {
  vehicleService,
  employeeService,
  gasStationService,
  fuelTypeService,
  fuelPurchaseService,
  reportService,
} from '../services/api'
import type {
  VehicleInsert,
  VehicleUpdate,
  EmployeeInsert,
  EmployeeUpdate,
  GasStationInsert,
  GasStationUpdate,
  FuelTypeInsert,
  FuelTypeUpdate,
  FuelPurchaseInsert,
  FuelPurchaseUpdate,
  FuelPurchaseFilters,
  VehicleFilters,
  EmployeeFilters,
} from '../types'

// Vehicle Hooks
export const useVehicles = (filters?: VehicleFilters) => {
  return useQuery({
    queryKey: ['vehicles', filters],
    queryFn: () => vehicleService.getAll(filters),
  })
}

export const useVehicle = (id: string) => {
  return useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleService.getById(id),
    enabled: !!id,
  })
}

export const useCreateVehicle = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: vehicleService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
    },
  })
}

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: VehicleUpdate }) =>
      vehicleService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
      queryClient.invalidateQueries({ queryKey: ['vehicle', id] })
    },
  })
}

export const useDeleteVehicle = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: vehicleService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
    },
  })
}

// Employee Hooks
export const useEmployees = (filters?: EmployeeFilters) => {
  return useQuery({
    queryKey: ['employees', filters],
    queryFn: () => employeeService.getAll(filters),
  })
}

export const useEmployee = (id: string) => {
  return useQuery({
    queryKey: ['employee', id],
    queryFn: () => employeeService.getById(id),
    enabled: !!id,
  })
}

export const useCreateEmployee = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: employeeService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: EmployeeUpdate }) =>
      employeeService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      queryClient.invalidateQueries({ queryKey: ['employee', id] })
    },
  })
}

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: employeeService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}

// Gas Station Hooks
export const useGasStations = () => {
  return useQuery({
    queryKey: ['gas-stations'],
    queryFn: gasStationService.getAll,
  })
}

export const useGasStation = (id: string) => {
  return useQuery({
    queryKey: ['gas-station', id],
    queryFn: () => gasStationService.getById(id),
    enabled: !!id,
  })
}

export const useCreateGasStation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: gasStationService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gas-stations'] })
    },
  })
}

export const useUpdateGasStation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: GasStationUpdate }) =>
      gasStationService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['gas-stations'] })
      queryClient.invalidateQueries({ queryKey: ['gas-station', id] })
    },
  })
}

export const useDeleteGasStation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: gasStationService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gas-stations'] })
    },
  })
}

// Vehicle Type Hooks
export const useVehicleTypes = () => {
  return useQuery({
    queryKey: ['vehicle-types'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vehicle_types')
        .select('*')
        .eq('is_active', true)
        .order('name')
      
      if (error) throw error
      return data || []
    },
  })
}

// Fuel Type Hooks
export const useFuelTypes = () => {
  return useQuery({
    queryKey: ['fuel-types'],
    queryFn: fuelTypeService.getAll,
  })
}

export const useFuelType = (id: string) => {
  return useQuery({
    queryKey: ['fuel-type', id],
    queryFn: () => fuelTypeService.getById(id),
    enabled: !!id,
  })
}

export const useCreateFuelType = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: fuelTypeService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fuel-types'] })
    },
  })
}

export const useUpdateFuelType = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FuelTypeUpdate }) =>
      fuelTypeService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['fuel-types'] })
      queryClient.invalidateQueries({ queryKey: ['fuel-type', id] })
    },
  })
}

export const useDeleteFuelType = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: fuelTypeService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fuel-types'] })
    },
  })
}

// Fuel Purchase Hooks
export const useFuelPurchases = (filters?: FuelPurchaseFilters) => {
  return useQuery({
    queryKey: ['fuel-purchases', filters],
    queryFn: () => fuelPurchaseService.getAll(filters),
  })
}

export const useFuelPurchase = (id: string) => {
  return useQuery({
    queryKey: ['fuel-purchase', id],
    queryFn: () => fuelPurchaseService.getById(id),
    enabled: !!id,
  })
}

export const useCreateFuelPurchase = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: fuelPurchaseService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fuel-purchases'] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}

export const useUpdateFuelPurchase = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FuelPurchaseUpdate }) =>
      fuelPurchaseService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['fuel-purchases'] })
      queryClient.invalidateQueries({ queryKey: ['fuel-purchase', id] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}

export const useDeleteFuelPurchase = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: fuelPurchaseService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fuel-purchases'] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}

// Report Hooks
export const useMonthlySummary = () => {
  return useQuery({
    queryKey: ['reports', 'monthly-summary'],
    queryFn: reportService.getMonthlySummary,
  })
}

export const useVehicleSummary = () => {
  return useQuery({
    queryKey: ['reports', 'vehicle-summary'],
    queryFn: reportService.getVehicleSummary,
  })
}

export const useEmployeeSummary = () => {
  return useQuery({
    queryKey: ['reports', 'employee-summary'],
    queryFn: reportService.getEmployeeSummary,
  })
}
