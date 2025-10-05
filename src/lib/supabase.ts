import { createClient } from '@supabase/supabase-js'

// Hardcoded Supabase credentials (temporary solution)
const supabaseUrl = 'https://oemyxgjagniyjsrxncsv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lbXl4Z2phZ25peWpzcnhuY3N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2NTMxMjYsImV4cCI6MjA3NTIyOTEyNn0._FDe4udf0uZVTd3ThCZUisGnjh7uv3iPNZbjCuKaHqw'

console.log('🔗 Connecting to Supabase:', supabaseUrl)
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Test connection
supabase.from('vehicle_types').select('*').limit(1).then(({ data, error }) => {
  if (error) {
    console.error('❌ Supabase connection test failed:', error.message)
    console.error('Error details:', error)
  } else {
    console.log('✅ Supabase connection successful!')
    console.log('📊 Sample data:', data)
  }
})

export { supabase }

// Database types
export type Database = {
  public: {
    Tables: {
      vehicle_types: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      vehicles: {
        Row: {
          id: string
          bmn_number: string
          vehicle_name: string
          license_plate: string | null
          vehicle_type_id: string
          account_number: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          bmn_number: string
          vehicle_name: string
          license_plate?: string | null
          vehicle_type_id: string
          account_number?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          bmn_number?: string
          vehicle_name?: string
          license_plate?: string | null
          vehicle_type_id?: string
          account_number?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      employees: {
        Row: {
          id: string
          nip: string | null
          full_name: string
          position: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nip?: string | null
          full_name: string
          position?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nip?: string | null
          full_name?: string
          position?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      gas_stations: {
        Row: {
          id: string
          name: string
          location: string | null
          station_code: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          location?: string | null
          station_code?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          location?: string | null
          station_code?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      fuel_types: {
        Row: {
          id: string
          name: string
          description: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      fuel_purchases: {
        Row: {
          id: string
          purchase_date: string
          month: string
          vehicle_id: string
          employee_id: string
          gas_station_id: string
          fuel_type_id: string
          fuel_amount_liters: number
          price_per_liter: number
          total_price: number
          amount_in_words: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          purchase_date: string
          month: string
          vehicle_id: string
          employee_id: string
          gas_station_id: string
          fuel_type_id: string
          fuel_amount_liters: number
          price_per_liter: number
          total_price: number
          amount_in_words?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          purchase_date?: string
          month?: string
          vehicle_id?: string
          employee_id?: string
          gas_station_id?: string
          fuel_type_id?: string
          fuel_amount_liters?: number
          price_per_liter?: number
          total_price?: number
          amount_in_words?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      monthly_fuel_summary: {
        Row: {
          month: string
          total_purchases: number
          total_liters: number
          total_cost: number
          avg_price_per_liter: number
        }
      }
      vehicle_fuel_summary: {
        Row: {
          vehicle_name: string
          license_plate: string | null
          vehicle_type: string
          total_purchases: number
          total_liters: number
          total_cost: number
        }
      }
      employee_fuel_summary: {
        Row: {
          full_name: string
          nip: string | null
          total_purchases: number
          total_liters: number
          total_cost: number
        }
      }
    }
  }
}
