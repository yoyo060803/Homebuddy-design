<?php
// Update House Cleaning service pricing in the database
// Upload this file to your IONOS hosting and run it via browser
header('Content-Type: text/plain');

// Database configuration
$host = 'db5018688874.hosting-data.io';
$username = 'dbu5179208';
$password = 'Iam@best06';
$database = 'dbs14799011';

try {
    echo "🔄 Connecting to database...\n";
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "✅ Database connection successful!\n\n";
    
    // Show current House Cleaning service data
    echo "📊 Current House Cleaning service data:\n";
    $stmt = $pdo->prepare("SELECT * FROM services WHERE name = 'House Cleaning'");
    $stmt->execute();
    $currentService = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($currentService) {
        echo "- ID: " . $currentService['id'] . "\n";
        echo "- Current price: " . $currentService['price'] . "\n";
        echo "- Current base_price: $" . $currentService['base_price'] . "\n";
        echo "- Current areas length: " . strlen($currentService['areas']) . " chars\n\n";
    } else {
        echo "❌ House Cleaning service not found!\n";
        exit(1);
    }
    
    // New pricing data structure matching the exact requirements
    $newAreasData = [
        [
            "id" => "bedroom",
            "name" => "Bedroom", 
            "sizes" => [
                "small" => ["sqft" => "<100", "price" => 25, "duration" => 0.5],
                "medium" => ["sqft" => "101-200", "price" => 32, "duration" => 0.75], 
                "large" => ["sqft" => ">200-300", "price" => 39, "duration" => 1.0]
            ]
        ],
        [
            "id" => "kitchen",
            "name" => "Kitchen",
            "sizes" => [
                "small" => ["sqft" => "<100", "price" => 30, "duration" => 0.75],
                "medium" => ["sqft" => "101-200", "price" => 40, "duration" => 1.0],
                "large" => ["sqft" => ">200-300", "price" => 50, "duration" => 1.5]
            ]
        ],
        [
            "id" => "living-room", 
            "name" => "Living Room",
            "sizes" => [
                "small" => ["sqft" => "<100", "price" => 35, "duration" => 0.75],
                "medium" => ["sqft" => "101-200", "price" => 45, "duration" => 1.0],
                "large" => ["sqft" => ">200-300", "price" => 55, "duration" => 1.5]
            ]
        ],
        [
            "id" => "washroom",
            "name" => "Washroom", 
            "sizes" => [
                "small" => ["sqft" => "<100", "price" => 20, "duration" => 0.5],
                "medium" => ["sqft" => "101-200", "price" => 25, "duration" => 0.75],
                "large" => ["sqft" => ">200-300", "price" => 30, "duration" => 1.0]
            ]
        ],
        [
            "id" => "full-house",
            "name" => "Full House",
            "sizes" => [
                "small" => ["sqft" => "<1000", "price" => 120, "duration" => 2.0],
                "medium" => ["sqft" => "1001-2000", "price" => 150, "duration" => 3.0],
                "large" => ["sqft" => ">2000-3000", "price" => 180, "duration" => 4.0]
            ]
        ]
    ];
    
    echo "🔄 Updating House Cleaning service with new pricing...\n";
    
    // Update the service with new pricing
    $stmt = $pdo->prepare("
        UPDATE services 
        SET 
            price = ?, 
            base_price = ?, 
            areas = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE name = 'House Cleaning'
    ");
    
    $newDisplayPrice = "From $20";
    $newBasePrice = 20.00;
    $newAreasJson = json_encode($newAreasData);
    
    $stmt->execute([$newDisplayPrice, $newBasePrice, $newAreasJson]);
    
    echo "✅ House Cleaning service updated successfully!\n\n";
    
    // Verify the update
    echo "📊 Updated House Cleaning service data:\n";
    $stmt = $pdo->prepare("SELECT * FROM services WHERE name = 'House Cleaning'");
    $stmt->execute();
    $updatedService = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($updatedService) {
        echo "- ID: " . $updatedService['id'] . "\n";
        echo "- New price: " . $updatedService['price'] . "\n";
        echo "- New base_price: $" . $updatedService['base_price'] . "\n";
        echo "- New areas JSON length: " . strlen($updatedService['areas']) . " chars\n";
        
        // Parse and display new pricing structure
        $areas = json_decode($updatedService['areas'], true);
        echo "\n📋 New pricing structure:\n";
        foreach ($areas as $area) {
            echo "- " . $area['name'] . ":\n";
            foreach ($area['sizes'] as $size => $details) {
                echo "  • " . ucfirst($size) . " (" . $details['sqft'] . " sqft): $" . $details['price'] . "\n";
            }
        }
        echo "\n";
    }
    
    echo "🎉 House Cleaning pricing update completed successfully!\n";
    echo "The live website should now show the updated pricing.\n\n";
    
    echo "🗑️  You can now delete this file (update-house-cleaning-pricing.php) from your server.\n";
    
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    exit(1);
}
?>