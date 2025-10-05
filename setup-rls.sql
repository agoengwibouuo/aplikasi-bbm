-- Script untuk mengatur Row Level Security (RLS) di Supabase
-- Jalankan script ini di SQL Editor di Supabase Dashboard

-- Enable RLS untuk semua tabel
ALTER TABLE vehicle_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE gas_stations ENABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_purchases ENABLE ROW LEVEL SECURITY;

-- Buat policies untuk anonymous access (untuk development)
-- Ini memungkinkan semua user untuk read/write data

-- Vehicle Types Policies
CREATE POLICY "Allow all operations on vehicle_types" ON vehicle_types
    FOR ALL USING (true) WITH CHECK (true);

-- Vehicles Policies  
CREATE POLICY "Allow all operations on vehicles" ON vehicles
    FOR ALL USING (true) WITH CHECK (true);

-- Employees Policies
CREATE POLICY "Allow all operations on employees" ON employees
    FOR ALL USING (true) WITH CHECK (true);

-- Gas Stations Policies
CREATE POLICY "Allow all operations on gas_stations" ON gas_stations
    FOR ALL USING (true) WITH CHECK (true);

-- Fuel Types Policies
CREATE POLICY "Allow all operations on fuel_types" ON fuel_types
    FOR ALL USING (true) WITH CHECK (true);

-- Fuel Purchases Policies
CREATE POLICY "Allow all operations on fuel_purchases" ON fuel_purchases
    FOR ALL USING (true) WITH CHECK (true);

-- Alternative: Jika ingin lebih secure, gunakan policies ini:
-- (Uncomment jika ingin menggunakan policies yang lebih secure)

/*
-- Read-only policies untuk semua tabel
CREATE POLICY "Allow read access to vehicle_types" ON vehicle_types
    FOR SELECT USING (true);

CREATE POLICY "Allow read access to vehicles" ON vehicles
    FOR SELECT USING (true);

CREATE POLICY "Allow read access to employees" ON employees
    FOR SELECT USING (true);

CREATE POLICY "Allow read access to gas_stations" ON gas_stations
    FOR SELECT USING (true);

CREATE POLICY "Allow read access to fuel_types" ON fuel_types
    FOR SELECT USING (true);

CREATE POLICY "Allow read access to fuel_purchases" ON fuel_purchases
    FOR SELECT USING (true);

-- Insert/Update/Delete policies (hanya untuk authenticated users)
CREATE POLICY "Allow authenticated users to modify vehicle_types" ON vehicle_types
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to modify vehicles" ON vehicles
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to modify employees" ON employees
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to modify gas_stations" ON gas_stations
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to modify fuel_types" ON fuel_types
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to modify fuel_purchases" ON fuel_purchases
    FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
*/

-- Test query untuk memastikan RLS bekerja
SELECT 'Testing RLS policies...' as status;

-- Test read access
SELECT COUNT(*) as vehicle_types_count FROM vehicle_types;
SELECT COUNT(*) as vehicles_count FROM vehicles;
SELECT COUNT(*) as employees_count FROM employees;
SELECT COUNT(*) as gas_stations_count FROM gas_stations;
SELECT COUNT(*) as fuel_types_count FROM fuel_types;
SELECT COUNT(*) as fuel_purchases_count FROM fuel_purchases;

-- Test insert (jika policies memungkinkan)
INSERT INTO vehicle_types (name, description) VALUES ('Test Type', 'Test Description') ON CONFLICT DO NOTHING;

-- Clean up test data
DELETE FROM vehicle_types WHERE name = 'Test Type';

SELECT 'RLS setup completed!' as status;
