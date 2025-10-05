// Test script untuk koneksi Supabase
import { supabase } from './src/lib/supabase'

async function testSupabaseConnection() {
  try {
    console.log('Testing Supabase connection...')
    
    // Test koneksi dengan query sederhana
    const { data, error } = await supabase
      .from('vehicle_types')
      .select('*')
      .limit(1)
    
    if (error) {
      console.error('❌ Supabase connection failed:', error.message)
      return false
    }
    
    console.log('✅ Supabase connection successful!')
    console.log('Sample data:', data)
    return true
  } catch (err) {
    console.error('❌ Connection error:', err)
    return false
  }
}

// Export untuk digunakan di browser console
if (typeof window !== 'undefined') {
  (window as any).testSupabaseConnection = testSupabaseConnection
}

export { testSupabaseConnection }
