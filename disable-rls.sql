-- Script untuk disable RLS sementara (untuk development)
-- Jalankan script ini di SQL Editor di Supabase Dashboard

-- Disable RLS untuk semua tabel (untuk development)
ALTER TABLE vehicle_types DISABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles DISABLE ROW LEVEL SECURITY;
ALTER TABLE employees DISABLE ROW LEVEL SECURITY;
ALTER TABLE gas_stations DISABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_types DISABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_purchases DISABLE ROW LEVEL SECURITY;

-- Test query untuk memastikan data bisa diakses
SELECT 'Testing access after disabling RLS...' as status;

-- Test read access
SELECT COUNT(*) as vehicle_types_count FROM vehicle_types;
SELECT COUNT(*) as vehicles_count FROM vehicles;
SELECT COUNT(*) as employees_count FROM employees;
SELECT COUNT(*) as gas_stations_count FROM gas_stations;
SELECT COUNT(*) as fuel_types_count FROM fuel_types;
SELECT COUNT(*) as fuel_purchases_count FROM fuel_purchases;

-- Test sample data
SELECT * FROM vehicle_types LIMIT 3;
SELECT * FROM vehicles LIMIT 3;
SELECT * FROM employees LIMIT 3;

SELECT 'RLS disabled successfully!' as status;
