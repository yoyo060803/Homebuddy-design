-- HomeBuddy Services Database Schema - CORRECT DATABASE NAME
-- Run this script in phpMyAdmin for your new database
-- Updated for correct database: dbs14799011

-- SELECT THE CORRECT DATABASE
USE `dbs14799011`;

-- Drop tables if they exist to start fresh
DROP TABLE IF EXISTS `status_checks`;
DROP TABLE IF EXISTS `services`;
DROP TABLE IF EXISTS `blocked_slots`;
DROP TABLE IF EXISTS `bookings`;

-- Create bookings table
CREATE TABLE `bookings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `booking_id` varchar(255) NOT NULL UNIQUE,
  `service` varchar(255) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) NOT NULL,
  `service_address` text NOT NULL,
  `service_date` date NOT NULL,
  `service_time` varchar(50) NOT NULL,
  `selected_areas` json DEFAULT NULL,
  `selected_sizes` json DEFAULT NULL,
  `duration` decimal(3,1) DEFAULT 1.0,
  `estimated_cost` decimal(10,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `admin_notes` text DEFAULT NULL,
  `status` enum('pending','confirmed','cancelled','completed') DEFAULT 'pending',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_service_date` (`service_date`),
  KEY `idx_customer_email` (`customer_email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create blocked_slots table for availability management
CREATE TABLE `blocked_slots` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `slots` json NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create services table for service management
CREATE TABLE `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `duration` decimal(3,1) DEFAULT 1.0,
  `base_price` decimal(10,2) DEFAULT NULL,
  `areas` json DEFAULT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create status_checks table for system monitoring
CREATE TABLE `status_checks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `endpoint` varchar(255) NOT NULL,
  `status` varchar(50) NOT NULL,
  `response_time` int(11) DEFAULT NULL,
  `checked_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_endpoint` (`endpoint`),
  KEY `idx_checked_at` (`checked_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert initial service data
INSERT INTO `services` (`name`, `description`, `price`, `duration`, `base_price`, `areas`) VALUES
('House Cleaning', 'Professional deep cleaning services for your home. We handle everything from bathrooms to kitchens, ensuring every corner sparkles.', 60.00, 1.0, 45.00, 
'[
  {"area": "living-room", "sizes": {"small": {"price": 45, "duration": 0.75}, "medium": {"price": 60, "duration": 1.0}, "large": {"price": 90, "duration": 1.5}}},
  {"area": "bedroom", "sizes": {"small": {"price": 35, "duration": 0.5}, "medium": {"price": 50, "duration": 0.75}, "large": {"price": 75, "duration": 1.0}}},
  {"area": "bathroom", "sizes": {"small": {"price": 40, "duration": 0.5}, "medium": {"price": 55, "duration": 0.75}, "large": {"price": 80, "duration": 1.0}}},
  {"area": "kitchen", "sizes": {"small": {"price": 50, "duration": 0.75}, "medium": {"price": 65, "duration": 1.0}, "large": {"price": 95, "duration": 1.5}}},
  {"area": "full-house", "sizes": {"small": {"price": 120, "duration": 2.0}, "medium": {"price": 180, "duration": 3.0}, "large": {"price": 250, "duration": 4.0}}}
]'),

('Lawn Mowing', 'Keep your lawn looking pristine with our professional lawn care services. Basic grass cutting and cleanup to keep your outdoor space beautiful.', 45.00, 1.0, NULL, NULL),

('Packers', 'Professional packing services to help you move. We provide packing materials and help with loading, unloading, and unpacking your belongings.', 120.00, 2.0, NULL, NULL);

-- Time Slots Table for storing available time slots
CREATE TABLE IF NOT EXISTS time_slots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    time_slot VARCHAR(20) NOT NULL UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default time slots
INSERT IGNORE INTO time_slots (time_slot, is_active) VALUES
('9:00 AM', TRUE),
('10:00 AM', TRUE), 
('11:00 AM', TRUE),
('12:00 PM', TRUE),
('1:00 PM', TRUE),
('2:00 PM', TRUE),
('3:00 PM', TRUE),
('4:00 PM', TRUE),
('5:00 PM', TRUE);

-- Verify tables were created
SHOW TABLES;

-- Display table structures
DESCRIBE bookings;
DESCRIBE blocked_slots; 
DESCRIBE services;
DESCRIBE status_checks;