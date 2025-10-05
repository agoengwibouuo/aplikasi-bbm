-- Database Schema untuk Aplikasi BBM Management
-- Supabase PostgreSQL Database

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabel Jenis Kendaraan
CREATE TABLE vehicle_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabel Kendaraan
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bmn_number VARCHAR(50) NOT NULL UNIQUE,
    vehicle_name VARCHAR(200) NOT NULL,
    license_plate VARCHAR(20),
    vehicle_type_id UUID REFERENCES vehicle_types(id),
    account_number VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabel Pegawai
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nip VARCHAR(50) UNIQUE,
    full_name VARCHAR(200) NOT NULL,
    position VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add constraint to allow multiple NULL values for nip
ALTER TABLE employees DROP CONSTRAINT IF EXISTS employees_nip_key;
CREATE UNIQUE INDEX employees_nip_unique ON employees (nip) WHERE nip IS NOT NULL AND nip != '';

-- 4. Tabel SPBU
CREATE TABLE gas_stations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    location VARCHAR(300),
    station_code VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Tabel Jenis BBM
CREATE TABLE fuel_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Tabel Pembelian BBM (Main Table)
CREATE TABLE fuel_purchases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    purchase_date DATE NOT NULL,
    month VARCHAR(20) NOT NULL,
    vehicle_id UUID REFERENCES vehicles(id),
    employee_id UUID REFERENCES employees(id),
    gas_station_id UUID REFERENCES gas_stations(id),
    fuel_type_id UUID REFERENCES fuel_types(id),
    fuel_amount_liters DECIMAL(10,3) NOT NULL,
    price_per_liter DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(15,2) NOT NULL,
    amount_in_words TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes untuk performa
CREATE INDEX idx_fuel_purchases_date ON fuel_purchases(purchase_date);
CREATE INDEX idx_fuel_purchases_month ON fuel_purchases(month);
CREATE INDEX idx_fuel_purchases_vehicle ON fuel_purchases(vehicle_id);
CREATE INDEX idx_fuel_purchases_employee ON fuel_purchases(employee_id);
CREATE INDEX idx_vehicles_bmn ON vehicles(bmn_number);
CREATE INDEX idx_employees_nip ON employees(nip);

-- Insert data master berdasarkan CSV
-- Jenis Kendaraan
INSERT INTO vehicle_types (name, description) VALUES
('Kendaraan Operasional Roda 2', 'Kendaraan bermotor roda dua untuk operasional'),
('Kendaraan Operasional Roda 4', 'Kendaraan bermotor roda empat untuk operasional');

-- Jenis BBM
INSERT INTO fuel_types (name, description) VALUES
('Pertamax', 'Bensin Pertamax'),
('Dexlite', 'Solar Dexlite'),
('Pertamina Dex', 'Solar Pertamina Dex');

-- Data Kendaraan (contoh dari CSV)
INSERT INTO vehicles (bmn_number, vehicle_name, license_plate, vehicle_type_id, account_number) VALUES
('3020104001.16', 'Jupiter MX Nopol AB 2847 IH', 'AB 2847 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020101002.2', 'CRV Nopol AB 1318 UH', 'AB 1318 UH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020102003.2', 'Innova Nopol AB 1880 UA', 'AB 1880 UA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020103002.4', 'Hillux Putih Nopol AB 8061 IA', 'AB 8061 IA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020104001.11', 'Jupiter Z Nopol AB 2210 IA', 'AB 2210 IA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020102003.7', 'Innova AB 1029 IA Nopol', 'AB 1029 IA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020104001.10', 'Honda Supra Nopol AB 2492 IH', 'AB 2492 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020102003.8', 'Innova AB 1027 IA Nopol', 'AB 1027 IA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020102003.6', 'Innova Nopol AB 1121 UH', 'AB 1121 UH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020103002.3', 'Hillux Silver Nopol AB 8060 IA', 'AB 8060 IA', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 4'), '7314.EBA.994.002.523121.C'),
('3020104001.14', 'Jupiter MX Nopol AB 2843 IH', 'AB 2843 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020104001.6', 'Mega Pro Nopol AB 2493 IH', 'AB 2493 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020104001.15', 'Jupiter MX Nopol AB 2844 IH', 'AB 2844 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020104001.7', 'Mega Pro Nopol AB 2495 IH', 'AB 2495 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D'),
('3020104001.9', 'Honda Supra Nopol AB 2494 IH', 'AB 2494 IH', (SELECT id FROM vehicle_types WHERE name = 'Kendaraan Operasional Roda 2'), '7314.EBA.994.002.523121.D');

-- Data Pegawai (contoh dari CSV)
INSERT INTO employees (nip, full_name) VALUES
('198109192025211036', 'Agung Nugroho'),
('198812222025211058', 'Taufiq Dermawan'),
(NULL, 'Hanna Nurrusmana'),
('198308122009121002', 'Icuk Kuslamdani'),
('198408302025211045', 'Edi Purwanto'),
('198803072025211070', 'Kiki Marjuki'),
('197006151998032003', 'Sri Widiastuti Lestari, S.Hut., M.Sc.'),
('197506082025211026', 'Murdani'),
('197704032002121004', 'Alwindawarman, S.Hut, M.App.Sc.'),
('197306262008121001', 'Muryadianto'),
('196706251991031004', 'Suparwit'),
('197710012009121001', 'Sunyoto Widodo'),
('19751010202011044', 'Herdas Restu Ariyanto'),
(NULL, 'Gilang'),
(NULL, 'Irul');

-- Data SPBU (contoh dari CSV)
INSERT INTO gas_stations (name, location, station_code) VALUES
('SPBU Jogja', 'Yogyakarta', 'JOGJA001'),
('SPBU Kusumanegara', 'Yogyakarta', 'KUSU001'),
('SPBU 4455105', 'Yogyakarta', '4455105'),
('SPBU Kopata', 'Yogyakarta', 'KOPATA001'),
('SPBU Kulonprogo', 'Kulon Progo', 'KULON001'),
('SPBU 55614', 'Yogyakarta', '55614'),
('SPBU 44.55614', 'Yogyakarta', '44.55614'),
('SPBU 4455102', 'Yogyakarta', '4455102'),
('SPBU Sultan Agung', 'Yogyakarta', 'SULTAN001'),
('SPBU Sewon', 'Bantul', 'SEWON001'),
('SPBU Kol Sugiono', 'Yogyakarta', 'KOL001'),
('SPBU 4455109', 'Yogyakarta', '4455109'),
('SPBU 4455211', 'Yogyakarta', '4455211');

-- Sample data pembelian BBM (beberapa contoh dari CSV)
INSERT INTO fuel_purchases (
    purchase_date, month, vehicle_id, employee_id, gas_station_id, fuel_type_id,
    fuel_amount_liters, price_per_liter, total_price, amount_in_words
) VALUES
('2025-01-03', 'January', 
 (SELECT id FROM vehicles WHERE bmn_number = '3020104001.16'),
 (SELECT id FROM employees WHERE nip = '198109192025211036'),
 (SELECT id FROM gas_stations WHERE name = 'SPBU Jogja'),
 (SELECT id FROM fuel_types WHERE name = 'Pertamax'),
 3.200, 12500.00, 40000.00, 'Empat puluh ribu rupiah'),

('2025-01-06', 'January',
 (SELECT id FROM vehicles WHERE bmn_number = '3020101002.2'),
 (SELECT id FROM employees WHERE nip = '198812222025211058'),
 (SELECT id FROM gas_stations WHERE name = 'SPBU Jogja'),
 (SELECT id FROM fuel_types WHERE name = 'Pertamax'),
 31.07, 12870.00, 400000.00, 'Empat ratus ribu rupiah'),

('2025-01-07', 'January',
 (SELECT id FROM vehicles WHERE bmn_number = '3020102003.2'),
 (SELECT id FROM employees WHERE full_name = 'Hanna Nurrusmana'),
 (SELECT id FROM gas_stations WHERE name = 'SPBU 4455105'),
 (SELECT id FROM fuel_types WHERE name = 'Pertamax'),
 20.00, 12500.00, 250000.00, 'Dua ratus lima puluh ribu rupiah');

-- Views untuk reporting
CREATE VIEW monthly_fuel_summary AS
SELECT 
    fp.month,
    COUNT(*) as total_purchases,
    SUM(fp.fuel_amount_liters) as total_liters,
    SUM(fp.total_price) as total_cost,
    AVG(fp.price_per_liter) as avg_price_per_liter
FROM fuel_purchases fp
GROUP BY fp.month
ORDER BY fp.month;

CREATE VIEW vehicle_fuel_summary AS
SELECT 
    v.vehicle_name,
    v.license_plate,
    vt.name as vehicle_type,
    COUNT(fp.id) as total_purchases,
    SUM(fp.fuel_amount_liters) as total_liters,
    SUM(fp.total_price) as total_cost
FROM vehicles v
LEFT JOIN vehicle_types vt ON v.vehicle_type_id = vt.id
LEFT JOIN fuel_purchases fp ON v.id = fp.vehicle_id
GROUP BY v.id, v.vehicle_name, v.license_plate, vt.name
ORDER BY total_cost DESC;

CREATE VIEW employee_fuel_summary AS
SELECT 
    e.full_name,
    e.nip,
    COUNT(fp.id) as total_purchases,
    SUM(fp.fuel_amount_liters) as total_liters,
    SUM(fp.total_price) as total_cost
FROM employees e
LEFT JOIN fuel_purchases fp ON e.id = fp.employee_id
GROUP BY e.id, e.full_name, e.nip
ORDER BY total_cost DESC;

-- Functions untuk update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers untuk auto-update timestamp
CREATE TRIGGER update_vehicle_types_updated_at BEFORE UPDATE ON vehicle_types FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_gas_stations_updated_at BEFORE UPDATE ON gas_stations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fuel_types_updated_at BEFORE UPDATE ON fuel_types FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fuel_purchases_updated_at BEFORE UPDATE ON fuel_purchases FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) - uncomment jika menggunakan Supabase Auth
-- ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE gas_stations ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE fuel_types ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE fuel_purchases ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE vehicle_types ENABLE ROW LEVEL SECURITY;

-- Policies untuk RLS (contoh - sesuaikan dengan kebutuhan)
-- CREATE POLICY "Enable read access for all users" ON vehicles FOR SELECT USING (true);
-- CREATE POLICY "Enable insert for authenticated users" ON vehicles FOR INSERT WITH CHECK (auth.role() = 'authenticated');
-- CREATE POLICY "Enable update for authenticated users" ON vehicles FOR UPDATE USING (auth.role() = 'authenticated');
-- CREATE POLICY "Enable delete for authenticated users" ON vehicles FOR DELETE USING (auth.role() = 'authenticated');
