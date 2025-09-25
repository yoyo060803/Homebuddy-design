-- HomeBuddy Services Database Setup
-- Execute these SQL commands in phpMyAdmin

USE homebuddy_services;

-- 1. Bookings table
CREATE TABLE IF NOT EXISTS `bookings` (
  `booking_id` varchar(36) NOT NULL,
  `service` varchar(255) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) NOT NULL,
  `service_address` text NOT NULL,
  `service_date` date NOT NULL,
  `service_time` varchar(20) NOT NULL,
  `selected_areas` json DEFAULT NULL,
  `selected_sizes` json DEFAULT NULL,
  `duration` decimal(4,2) DEFAULT 1.00,
  `estimated_cost` decimal(10,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` varchar(50) DEFAULT 'confirmed',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`booking_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Blocked slots table
CREATE TABLE IF NOT EXISTS `blocked_slots` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `slots` json NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Services table
CREATE TABLE IF NOT EXISTS `services` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` varchar(100) DEFAULT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `min_duration` decimal(4,2) DEFAULT NULL,
  `max_duration` decimal(4,2) DEFAULT NULL,
  `base_price` decimal(10,2) DEFAULT NULL,
  `areas` json DEFAULT NULL,
  `features` json DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Status checks table
CREATE TABLE IF NOT EXISTS `status_checks` (
  `id` varchar(36) NOT NULL,
  `client_name` varchar(255) NOT NULL,
  `timestamp` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample services data
INSERT INTO `services` (`id`, `name`, `description`, `price`, `duration`, `min_duration`, `max_duration`, `base_price`, `areas`, `features`, `category`) VALUES
(1, 'House Cleaning', 'Professional deep cleaning services for your home. We handle everything from bathrooms to kitchens, ensuring every corner sparkles.', 'From $60', '45min-6 hours', 0.75, 8.00, 60.00, 
'[
  {
    "id": "living-room",
    "name": "Living Room",
    "sizes": {
      "small": {"price": 45, "duration": 0.75, "sqft": "< 100 sq ft"},
      "medium": {"price": 60, "duration": 1, "sqft": "< 200 sq ft"},
      "large": {"price": 90, "duration": 1.5, "sqft": "200-300 sq ft"}
    }
  },
  {
    "id": "bedroom",
    "name": "Bedroom",
    "sizes": {
      "small": {"price": 45, "duration": 0.75, "sqft": "< 100 sq ft"},
      "medium": {"price": 60, "duration": 1, "sqft": "< 200 sq ft"},
      "large": {"price": 90, "duration": 1.5, "sqft": "200-300 sq ft"}
    }
  },
  {
    "id": "bathroom",
    "name": "Bathroom",
    "sizes": {
      "small": {"price": 45, "duration": 0.75, "sqft": "< 100 sq ft"},
      "medium": {"price": 60, "duration": 1, "sqft": "< 200 sq ft"},
      "large": {"price": 90, "duration": 1.5, "sqft": "200-300 sq ft"}
    }
  },
  {
    "id": "kitchen",
    "name": "Kitchen",
    "sizes": {
      "small": {"price": 45, "duration": 0.75, "sqft": "< 100 sq ft"},
      "medium": {"price": 60, "duration": 1, "sqft": "< 200 sq ft"},
      "large": {"price": 90, "duration": 1.5, "sqft": "200-300 sq ft"}
    }
  },
  {
    "id": "full-house",
    "name": "Full House",
    "sizes": {
      "small": {"price": 120, "duration": 2, "sqft": "< 500 sq ft"},
      "medium": {"price": 240, "duration": 4, "sqft": "< 1000 sq ft"},
      "large": {"price": 360, "duration": 6, "sqft": "1000-2000 sq ft"}
    }
  }
]',
'["Deep cleaning of selected areas", "Kitchen & bathroom sanitization", "Vacuum & mop all floors", "Dust furniture & surfaces", "Eco-friendly cleaning products"]', 'cleaning'),

(2, 'Lawn Mowing', 'Keep your lawn looking pristine with our professional lawn care services. Basic grass cutting and cleanup to keep your outdoor space beautiful.', 'From $45', '1-2 hours', 1.00, 3.00, 45.00, NULL, 
'["Grass cutting only", "Leaf blowing & cleanup", "Weed removal", "Basic garden maintenance", "Seasonal lawn care tips"]', 'lawn'),

(3, 'Packers', 'Professional packing services to help you move. We provide packing materials and help with loading, unloading, and unpacking your belongings.', 'From $120', '1-8 hours', 1.00, 12.00, 120.00, NULL,
'["Professional packing materials", "Careful item wrapping", "Loading & unloading truck", "Unpacking services", "Experienced packing professionals"]', 'packing');