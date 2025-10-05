// Test koneksi Supabase langsung
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oemyxgjagniyjsrxncsv.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lbXl4Z2phZ25peWpzcnhuY3N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2NTMxMjYsImV4cCI6MjA3NTIyOTEyNn0._FDe4udf0uZVTd3ThCZUisGnjh7uv3iPNZbjCuKaHqw'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('🔍 Testing Supabase connection...')
  
  try {
    // Test 1: Cek apakah bisa connect
    console.log('1. Testing basic connection...')
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
    
    if (tablesError) {
      console.error('❌ Connection failed:', tablesError.message)
      return
    }
    
    console.log('✅ Connection successful!')
    console.log('📋 Available tables:', tables?.map(t => t.table_name))
    
    // Test 2: Cek tabel yang dibutuhkan
    const requiredTables = ['vehicle_types', 'vehicles', 'employees', 'gas_stations', 'fuel_types', 'fuel_purchases']
    const availableTableNames = tables?.map(t => t.table_name) || []
    
    console.log('\n2. Checking required tables...')
    for (const table of requiredTables) {
      if (availableTableNames.includes(table)) {
        console.log(`✅ ${table} - exists`)
      } else {
        console.log(`❌ ${table} - missing`)
      }
    }
    
    // Test 3: Cek data di tabel
    console.log('\n3. Checking data in tables...')
    for (const table of requiredTables) {
      if (availableTableNames.includes(table)) {
        const { data, error } = await supabase.from(table).select('*').limit(1)
        if (error) {
          console.log(`❌ ${table} - error:`, error.message)
        } else {
          console.log(`✅ ${table} - ${data?.length || 0} records`)
        }
      }
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

// Export untuk digunakan di browser
if (typeof window !== 'undefined') {
  (window as any).testSupabaseConnection = testConnection
}

export { testConnection }
