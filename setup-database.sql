-- Script untuk setup database BBM Management di Supabase
-- Jalankan script ini di SQL Editor di Supabase Dashboard

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if they exist (untuk clean setup)
DROP TABLE IF EXISTS fuel_purchases CASCADE;
DROP TABLE IF EXISTS fuel_types CASCADE;
DROP TABLE IF EXISTS gas_stations CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS vehicle_types CASCADE;
DROP TABLE IF EXISTS employees CASCADE;

-- Create vehicle_types table
CREATE TABLE vehicle_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create vehicles table
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bmn_number VARCHAR(50) UNIQUE NOT NULL,
    vehicle_name VARCHAR(200) NOT NULL,
    license_plate VARCHAR(20),
    vehicle_type_id UUID REFERENCES vehicle_types(id),
    account_number VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create employees table
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nip VARCHAR(50),
    full_name VARCHAR(200) NOT NULL,
    position VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add constraint to allow multiple NULL values for nip
CREATE UNIQUE INDEX employees_nip_unique ON employees (nip) WHERE nip IS NOT NULL AND nip != '';

-- Create gas_stations table
CREATE TABLE gas_stations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    location TEXT,
    station_code VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create fuel_types table
CREATE TABLE fuel_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create fuel_purchases table
CREATE TABLE fuel_purchases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    purchase_date DATE NOT NULL,
    month VARCHAR(20) NOT NULL,
    vehicle_id UUID REFERENCES vehicles(id),
    employee_id UUID REFERENCES employees(id),
    gas_station_id UUID REFERENCES gas_stations(id),
    fuel_type_id UUID REFERENCES fuel_types(id),
    fuel_amount_liters DECIMAL(10,2) NOT NULL,
    price_per_liter DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(15,2) NOT NULL,
    amount_in_words TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data
INSERT INTO vehicle_types (name, description) VALUES
('Sedan', 'Kendaraan sedan untuk keperluan dinas'),
('SUV', 'Kendaraan SUV untuk perjalanan jauh'),
('Pickup', 'Kendaraan pickup untuk keperluan operasional'),
('Minibus', 'Kendaraan minibus untuk transportasi tim');

INSERT INTO employees (nip, full_name, position) VALUES
('198109192025211036', 'Agung Nugroho', 'Kepala Bagian'),
('198812222025211058', 'Taufiq Dermawan', 'Staff Operasional'),
(NULL, 'Hanna Nurrusmana', 'Staff Administrasi'),
('198308122009121002', 'Icuk Kuslamdani', 'Driver'),
(NULL, 'Gilang', 'Staff'),
(NULL, 'Irul', 'Staff');

INSERT INTO gas_stations (name, location, station_code) VALUES
('SPBU 4455105', 'Jl. Sudirman No. 123, Jakarta', '4455105'),
('SPBU 4455106', 'Jl. Thamrin No. 456, Jakarta', '4455106'),
('SPBU 4455107', 'Jl. Gatot Subroto No. 789, Jakarta', '4455107');

INSERT INTO fuel_types (name, description) VALUES
('Pertamax', 'Bensin premium dengan oktan tinggi'),
('Pertalite', 'Bensin dengan harga lebih terjangkau'),
('Solar', 'Bahan bakar diesel untuk kendaraan komersial');

INSERT INTO vehicles (bmn_number, vehicle_name, license_plate, vehicle_type_id, account_number) VALUES
('3020102003.1', 'Toyota Avanza', 'B 1234 ABC', (SELECT id FROM vehicle_types WHERE name = 'Sedan'), '1234567890'),
('3020102003.2', 'Toyota Innova', 'B 5678 DEF', (SELECT id FROM vehicle_types WHERE name = 'SUV'), '1234567891'),
('3020102003.3', 'Mitsubishi Triton', 'B 9012 GHI', (SELECT id FROM vehicle_types WHERE name = 'Pickup'), '1234567892');

INSERT INTO fuel_purchases (purchase_date, month, vehicle_id, employee_id, gas_station_id, fuel_type_id, fuel_amount_liters, price_per_liter, total_price, amount_in_words, notes) VALUES
('2024-01-07', 'January', (SELECT id FROM vehicles WHERE bmn_number = '3020102003.1'), (SELECT id FROM employees WHERE full_name = 'Agung Nugroho'), (SELECT id FROM gas_stations WHERE name = 'SPBU 4455105'), (SELECT id FROM fuel_types WHERE name = 'Pertamax'), 20.00, 12500.00, 250000.00, 'Dua ratus lima puluh ribu rupiah', 'Pembelian untuk keperluan dinas'),
('2024-01-15', 'January', (SELECT id FROM vehicles WHERE bmn_number = '3020102003.2'), (SELECT id FROM employees WHERE full_name = 'Taufiq Dermawan'), (SELECT id FROM gas_stations WHERE name = 'SPBU 4455106'), (SELECT id FROM fuel_types WHERE name = 'Pertamax'), 30.00, 12500.00, 375000.00, 'Tiga ratus tujuh puluh lima ribu rupiah', 'Pembelian untuk perjalanan dinas'),
('2024-01-20', 'January', (SELECT id FROM vehicles WHERE bmn_number = '3020102003.3'), (SELECT id FROM employees WHERE full_name = 'Hanna Nurrusmana'), (SELECT id FROM gas_stations WHERE name = 'SPBU 4455107'), (SELECT id FROM fuel_types WHERE name = 'Solar'), 50.00, 10000.00, 500000.00, 'Lima ratus ribu rupiah', 'Pembelian solar untuk operasional'),
('2024-02-05', 'February', (SELECT id FROM vehicles WHERE bmn_number = '3020102003.1'), (SELECT id FROM employees WHERE full_name = 'Icuk Kuslamdani'), (SELECT id FROM gas_stations WHERE name = 'SPBU 4455105'), (SELECT id FROM fuel_types WHERE name = 'Pertalite'), 25.00, 10000.00, 250000.00, 'Dua ratus lima puluh ribu rupiah', 'Pembelian pertalite untuk keperluan rutin');

-- Disable RLS untuk development (opsional)
ALTER TABLE vehicle_types DISABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles DISABLE ROW LEVEL SECURITY;
ALTER TABLE employees DISABLE ROW LEVEL SECURITY;
ALTER TABLE gas_stations DISABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_types DISABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_purchases DISABLE ROW LEVEL SECURITY;

-- Create indexes for better performance
CREATE INDEX idx_fuel_purchases_date ON fuel_purchases(purchase_date);
CREATE INDEX idx_fuel_purchases_month ON fuel_purchases(month);
CREATE INDEX idx_fuel_purchases_vehicle ON fuel_purchases(vehicle_id);
CREATE INDEX idx_fuel_purchases_employee ON fuel_purchases(employee_id);

-- Verify data
SELECT 'vehicle_types' as table_name, COUNT(*) as count FROM vehicle_types
UNION ALL
SELECT 'vehicles', COUNT(*) FROM vehicles
UNION ALL
SELECT 'employees', COUNT(*) FROM employees
UNION ALL
SELECT 'gas_stations', COUNT(*) FROM gas_stations
UNION ALL
SELECT 'fuel_types', COUNT(*) FROM fuel_types
UNION ALL
SELECT 'fuel_purchases', COUNT(*) FROM fuel_purchases;
