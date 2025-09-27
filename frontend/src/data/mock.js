export const mockData = {
  services: [
    {
      id: 1,
      name: "House Cleaning",
      description: "Professional deep cleaning services for your home with eco-friendly products.",
      price: "From $20",
      duration: "30min-6 hours",
      minDuration: 0.5, // 30 minutes
      maxDuration: 6,
      base_price: 20, // $20 per hour
      areas: [
        { 
          id: "living-room", 
          name: "Living Room", 
          sizes: {
            small: { price: 30, duration: 0.5, sqft: "less than 100 sq ft." },
            medium: { price: 42, duration: 0.75, sqft: "101-200 sq ft." },
            large: { price: 54, duration: 1.0, sqft: "more than 200-300 sq ft." }
          }
        },
        { 
          id: "bedroom", 
          name: "Bedroom", 
          sizes: {
            small: { price: 25, duration: 0.5, sqft: "less than 100 sq ft." },
            medium: { price: 32, duration: 0.75, sqft: "101-200 sq ft." },
            large: { price: 39, duration: 1.0, sqft: "more than 200-300 sq ft." }
          }
        },
        { 
          id: "bathroom", 
          name: "Washroom", 
          sizes: {
            small: { price: 40, duration: 0.5, sqft: "less than 50 sq ft." },
            medium: { price: 50, duration: 0.75, sqft: "50-100 sq ft." },
            large: { price: 60, duration: 1.0, sqft: "more than 100-200 sq ft." }
          }
        },
        { 
          id: "kitchen", 
          name: "Kitchen", 
          sizes: {
            small: { price: 23, duration: 0.5, sqft: "less than 100 sq ft." },
            medium: { price: 36, duration: 0.75, sqft: "101-200 sq ft." },
            large: { price: 49, duration: 1.0, sqft: "more than 200-300 sq ft." }
          }
        },
        { 
          id: "full-house", 
          name: "Full House", 
          sizes: {
            small: { price: 175, duration: 3.0, sqft: "1 bed bath" },
            medium: { price: 250, duration: 4.5, sqft: "2 bed bath" },
            large: { price: 400, duration: 6.0, sqft: "2-5 bed bath" }
          }
        }
      ],
      features: [
        "Deep cleaning of selected areas",
        "Kitchen & bathroom sanitization", 
        "Vacuum & mop all floors",
        "Dust furniture & surfaces",
        "Eco-friendly cleaning products"
      ],
      category: "cleaning"
    },
    {
      id: 2,
      name: "Lawn Mowing", 
      description: "Keep your lawn looking pristine with our professional lawn care services. Basic grass cutting and cleanup to keep your outdoor space beautiful.",
      price: "From $45",
      duration: "1-2 hours",
      minDuration: 1,
      maxDuration: 3,
      features: [
        "Grass cutting only",
        "Leaf blowing & cleanup",
        "Weed removal",
        "Basic garden maintenance",
        "Seasonal lawn care tips"
      ],
      category: "lawn"
    },
    {
      id: 3,
      name: "Packers",
      description: "Professional packing services to help you move. We provide packing materials and help with loading, unloading, and unpacking your belongings.",
      price: "From $120",
      duration: "1-8 hours", 
      minDuration: 1,
      maxDuration: 12,
      features: [
        "Professional packing materials",
        "Careful item wrapping",
        "Loading & unloading truck",
        "Unpacking services",
        "Experienced packing professionals"
      ],
      category: "packing"
    }
  ],

  reviews: [
    {
      id: 1,
      customer: "Sarah Johnson",
      rating: 5,
      comment: "Absolutely fantastic service! The cleaning team was thorough, professional, and left my house spotless. Highly recommend!",
      service: "House Cleaning",
      date: "2024-01-15"
    },
    {
      id: 2,
      customer: "Mike Chen", 
      rating: 5,
      comment: "Great lawn service! They transformed my overgrown yard into something beautiful. Very reliable and fair pricing too.",
      service: "Lawn Mowing",
      date: "2024-01-18"
    },
    {
      id: 3,
      customer: "Emily Rodriguez",
      rating: 5,
      comment: "The moving team was incredible. They packed everything carefully and made our move stress-free. Worth every penny!",
      service: "Packing & Moving", 
      date: "2024-01-20"
    },
    {
      id: 4,
      customer: "David Thompson",
      rating: 5,
      comment: "Professional, punctual, and thorough. The house cleaning service exceeded my expectations. Will definitely book again!",
      service: "House Cleaning",
      date: "2024-01-22"
    },
    {
      id: 5,
      customer: "Lisa Wang",
      rating: 5,
      comment: "Excellent lawn care service. My neighbors have been asking who takes care of my yard. Highly professional team!",
      service: "Lawn Mowing",
      date: "2024-01-25"
    },
    {
      id: 6,
      customer: "Robert Davis",
      rating: 5,
      comment: "Moving can be stressful, but this team made it seamless. Everything arrived safely and they were so careful with fragile items.",
      service: "Packing & Moving",
      date: "2024-01-28"
    }
  ],

  bookings: [
    {
      id: 1,
      service: "House Cleaning",
      date: "2024-02-15",
      time: "10:00 AM",
      customer: "John Doe",
      status: "confirmed",
      address: "123 Main St, City, State"
    },
    {
      id: 2, 
      service: "Lawn Mowing",
      date: "2024-02-16",
      time: "2:00 PM", 
      customer: "Jane Smith",
      status: "pending",
      address: "456 Oak Ave, City, State"
    }
  ],

  quotes: [
    {
      id: 1,
      name: "Alice Brown",
      email: "alice@example.com",
      phone: "(555) 123-4567",
      service: "House Cleaning",
      message: "Looking for weekly cleaning service for a 3-bedroom house",
      status: "pending",
      date: "2024-01-30"
    },
    {
      id: 2,
      name: "Tom Wilson", 
      email: "tom@example.com",
      phone: "(555) 987-6543",
      service: "Packing & Moving",
      message: "Need help moving a 2-bedroom apartment across town next month",
      status: "responded",
      date: "2024-01-29"
    }
  ],

  availableSlots: {
    "2025-09-18": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-19": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-20": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-21": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-22": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-23": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-24": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-25": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-26": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-27": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-28": ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    "2025-09-30": ["8:00 AM", "10:00 AM", "1:00 PM"],
    "2025-10-01": ["9:00 AM", "11:00 AM", "3:00 PM", "4:00 PM"],
    "2025-10-02": ["10:00 AM", "12:00 PM", "2:00 PM"],
    "2025-10-03": ["9:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"],
    "2025-10-04": ["8:00 AM", "11:00 AM", "4:00 PM"],
    "2025-10-05": ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"],
    "2025-10-07": ["11:00 AM", "12:00 PM", "1:00 PM", "4:00 PM"],
    "2025-10-08": ["9:00 AM", "2:00 PM", "4:00 PM"],
    "2025-10-09": ["10:00 AM", "1:00 PM", "3:00 PM"],
    "2025-10-10": ["8:00 AM", "11:00 AM", "5:00 PM"],
    "2025-10-11": ["9:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"],
    "2025-10-12": ["10:00 AM", "1:00 PM", "3:00 PM"]
  },

  chatMessages: [
    {
      id: 1,
      text: "Hello! How can I help you today?",
      sender: "support",
      timestamp: new Date().toISOString()
    }
  ]
};