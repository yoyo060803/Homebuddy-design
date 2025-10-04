-- Create coupons table for HomeBuddy Services
-- Run this in your IONOS MySQL database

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

-- Also update bookings table to add coupon fields
ALTER TABLE bookings 
ADD COLUMN IF NOT EXISTS coupon_code VARCHAR(50) NULL,
ADD COLUMN IF NOT EXISTS discount_amount DECIMAL(10,2) NULL DEFAULT 0.00,
ADD COLUMN IF NOT EXISTS final_cost DECIMAL(10,2) NULL;

-- Add index for coupon lookups
ALTER TABLE bookings ADD INDEX IF NOT EXISTS idx_coupon_code (coupon_code);
