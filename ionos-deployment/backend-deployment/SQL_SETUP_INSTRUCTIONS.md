# SQL Setup Instructions - Fixed Version

## The Error You Got

The error happened because older MySQL versions don't support `IF NOT EXISTS` with `ALTER TABLE ADD COLUMN`.

## Solution: Run These Queries One by One

### Option 1: Simple Method (Ignore Errors)

Copy and paste **ONE QUERY AT A TIME** in phpMyAdmin:

#### Query 1: Create coupons table
```sql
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
```

#### Query 2: Add coupon_code column
```sql
ALTER TABLE bookings ADD COLUMN coupon_code VARCHAR(50) NULL;
```
*(If you get error "column already exists", that's OK - skip to next)*

#### Query 3: Add discount_amount column
```sql
ALTER TABLE bookings ADD COLUMN discount_amount DECIMAL(10,2) NULL DEFAULT 0.00;
```
*(If you get error "column already exists", that's OK - skip to next)*

#### Query 4: Add final_cost column
```sql
ALTER TABLE bookings ADD COLUMN final_cost DECIMAL(10,2) NULL;
```
*(If you get error "column already exists", that's OK - skip to next)*

#### Query 5: Add index
```sql
ALTER TABLE bookings ADD INDEX idx_coupon_code (coupon_code);
```
*(If you get error "index already exists", that's OK - you're done!)*

---

### Option 2: Smart Method (No Errors)

Use the **CREATE_COUPONS_TABLE_SAFE.sql** file which checks before adding columns.

Just copy ALL of it and paste in phpMyAdmin. It will automatically skip columns that already exist.

---

## Verify It Worked

Run these queries to check:

### Check coupons table exists:
```sql
SHOW TABLES LIKE 'coupons';
```
Should return: `coupons`

### Check coupons table structure:
```sql
DESCRIBE coupons;
```
Should show 7 columns: id, code, discount_percentage, usage_limit, times_used, active, created_at

### Check bookings table has new columns:
```sql
DESCRIBE bookings;
```
Should include: coupon_code, discount_amount, final_cost

### Check if index exists:
```sql
SHOW INDEX FROM bookings WHERE Key_name = 'idx_coupon_code';
```
Should return one row

---

## Quick Test

After setup, test inserting a coupon:

```sql
INSERT INTO coupons (id, code, discount_percentage, usage_limit, times_used, active, created_at)
VALUES (
    UUID(),
    'TEST20',
    20.00,
    100,
    0,
    1,
    NOW()
);
```

Check it:
```sql
SELECT * FROM coupons WHERE code = 'TEST20';
```

Should return your test coupon!

---

## Common Errors and Solutions

### Error: "Duplicate column name 'coupon_code'"
**Meaning:** Column already exists  
**Solution:** Skip that query, move to next one

### Error: "Duplicate key name 'idx_coupon_code'"
**Meaning:** Index already exists  
**Solution:** You're done! The table is ready

### Error: "Table 'coupons' already exists"
**Meaning:** Coupons table already created  
**Solution:** Skip to adding columns (Query 2)

### Error: "Unknown table 'bookings'"
**Meaning:** Your bookings table has a different name  
**Solution:** 
1. Run: `SHOW TABLES;` to see all table names
2. Replace `bookings` with your actual table name in the queries

---

## Still Having Issues?

Try this diagnostic query:
```sql
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'dbs14799011'
AND TABLE_NAME = 'bookings'
ORDER BY ORDINAL_POSITION;
```

This will show all columns in your bookings table. Send me the output if you need help!
