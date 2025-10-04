-- Create coupons table for HomeBuddy Services
-- Run this in your IONOS MySQL database

-- Step 1: Create coupons table
CREATE TABLE IF NOT EXISTS coupons (
    id VARCHAR(36) PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    discount_percentage DECIMAL(5,2) NOT NULL,
    usage_limit INT NOT NULL DEFAULT 0,
    times_used INT NOT NULL DEFAULT 0,
    active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_code (code),
    INDEX idx_active (active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Step 2: Add coupon fields to bookings table
-- Note: If columns already exist, you'll get an error which you can ignore
ALTER TABLE bookings ADD COLUMN coupon_code VARCHAR(50) NULL;
ALTER TABLE bookings ADD COLUMN discount_amount DECIMAL(10,2) NULL DEFAULT 0.00;
ALTER TABLE bookings ADD COLUMN final_cost DECIMAL(10,2) NULL;

-- Step 3: Add index for coupon lookups
-- Note: If index already exists, you'll get an error which you can ignore
ALTER TABLE bookings ADD INDEX idx_coupon_code (coupon_code);
