-- Safe SQL Script for Coupons Table
-- This version checks before adding columns (no errors if already exists)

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

-- Step 2: Check if columns exist before adding
SET @dbname = DATABASE();

-- Add coupon_code column if it doesn't exist
SET @s = (SELECT IF(
    (SELECT COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE table_name = 'bookings'
        AND table_schema = @dbname
        AND column_name = 'coupon_code'
    ) > 0,
    'SELECT ''Column coupon_code already exists'' AS msg',
    'ALTER TABLE bookings ADD COLUMN coupon_code VARCHAR(50) NULL'
));
PREPARE stmt FROM @s;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add discount_amount column if it doesn't exist
SET @s = (SELECT IF(
    (SELECT COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE table_name = 'bookings'
        AND table_schema = @dbname
        AND column_name = 'discount_amount'
    ) > 0,
    'SELECT ''Column discount_amount already exists'' AS msg',
    'ALTER TABLE bookings ADD COLUMN discount_amount DECIMAL(10,2) NULL DEFAULT 0.00'
));
PREPARE stmt FROM @s;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add final_cost column if it doesn't exist
SET @s = (SELECT IF(
    (SELECT COUNT(*)
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE table_name = 'bookings'
        AND table_schema = @dbname
        AND column_name = 'final_cost'
    ) > 0,
    'SELECT ''Column final_cost already exists'' AS msg',
    'ALTER TABLE bookings ADD COLUMN final_cost DECIMAL(10,2) NULL'
));
PREPARE stmt FROM @s;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add index if it doesn't exist
SET @s = (SELECT IF(
    (SELECT COUNT(*)
        FROM INFORMATION_SCHEMA.STATISTICS
        WHERE table_name = 'bookings'
        AND table_schema = @dbname
        AND index_name = 'idx_coupon_code'
    ) > 0,
    'SELECT ''Index idx_coupon_code already exists'' AS msg',
    'ALTER TABLE bookings ADD INDEX idx_coupon_code (coupon_code)'
));
PREPARE stmt FROM @s;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Verify the changes
SELECT 'Coupons table and booking columns created successfully!' AS status;
