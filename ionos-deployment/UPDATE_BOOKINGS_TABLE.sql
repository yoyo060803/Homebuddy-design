-- Add admin_notes and updated_at columns to bookings table
-- Run this SQL script in phpMyAdmin after running CREATE_TABLES.sql

-- Add admin_notes column for storing admin notes when confirming/cancelling bookings
ALTER TABLE bookings ADD COLUMN admin_notes TEXT NULL AFTER notes;

-- Add updated_at column for tracking when bookings are modified
ALTER TABLE bookings ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Verify the table structure
DESCRIBE bookings;