-- Script untuk membersihkan database jika ada masalah constraint
-- Jalankan script ini jika database sudah ada dan mengalami error

-- Hapus semua data dan constraints yang bermasalah
DROP TABLE IF EXISTS fuel_purchases CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS gas_stations CASCADE;
DROP TABLE IF EXISTS fuel_types CASCADE;
DROP TABLE IF EXISTS vehicle_types CASCADE;

-- Hapus views jika ada
DROP VIEW IF EXISTS monthly_fuel_summary CASCADE;
DROP VIEW IF EXISTS vehicle_fuel_summary CASCADE;
DROP VIEW IF EXISTS employee_fuel_summary CASCADE;

-- Hapus function jika ada
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Sekarang jalankan script database-fixed.sql yang sudah diperbaiki
