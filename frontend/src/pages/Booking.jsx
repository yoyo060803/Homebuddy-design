import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Calendar } from '../components/ui/calendar';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { toast } from 'sonner';
import { Calendar as CalendarIcon, Clock, MapPin, User } from 'lucide-react';
import { mockData } from '../data/mock';
import SEO from '../components/SEO';

export default function Booking() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [servicesLoaded, setServicesLoaded] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponValid, setCouponValid] = useState(null);
  const [couponData, setCouponData] = useState(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  // Fetch services from database with auto-refresh capability
  const fetchServices = async (showLoading = false) => {
    if (showLoading) {
      console.log('🔄 Refreshing service data...');
    }
    
    try {
      // Call the actual PHP file directly (bypasses .htaccess routing)
      const apiUrl = `${BACKEND_URL}/api/admin-services.php`;
      console.log('🔄 Booking form fetching services from:', apiUrl);
      const response = await fetch(`${apiUrl}?t=${Date.now()}`); // Cache busting
      
      // Check HTTP status
      if (!response.ok) {
        console.error('❌ Booking form services fetch HTTP error:', response.status, response.statusText);
        console.log('⚠️ Falling back to mock data due to HTTP error');
        setServices(mockData.services);
        setServicesLoaded(true);
        return;
      }

      // Check content type
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('❌ Booking form services fetch error: Received non-JSON response');
        console.error('Content-Type:', contentType);
        console.error('Response preview:', text.substring(0, 200));
        console.log('⚠️ Falling back to mock data due to non-JSON response');
        setServices(mockData.services);
        setServicesLoaded(true);
        return;
      }

      // Parse JSON
      const data = await response.json();
      console.log('📊 Booking form services response:', data);
      
      if (data.success && data.services.length > 0) {
        console.log('✅ Booking form using database services:', data.services.length, 'services');
        setServices(data.services);
        setServicesLoaded(true);
        
        // If a service is currently selected, update its data
        if (selectedService) {
          const updatedService = data.services.find(s => s.name === selectedService);
          if (updatedService) {
            console.log('🔄 Updated selected service data:', updatedService);
          }
        }
      } else {
        console.log('⚠️ Booking form using mock data - API response not successful');
        setServices(mockData.services);
        setServicesLoaded(true);
      }
    } catch (error) {
      console.error('❌ Booking form services fetch error:', error);
      console.log('⚠️ Falling back to mock data due to fetch error');
      setServices(mockData.services);
      setServicesLoaded(true);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getSelectedServiceData = () => {
    const service = services.find(service => service.name === selectedService);
    
    // Fix area data structure if needed
    if (service && service.areas && Array.isArray(service.areas)) {
      const fixedAreas = service.areas.map(area => {
        // Handle old format: {area: "living-room", sizes: {...}}
        if (area.area && !area.id && !area.name) {
          const areaNames = {
            'living-room': 'Living Room',
            'bedroom': 'Bedroom',
            'bathroom': 'Bathroom',
            'kitchen': 'Kitchen',
            'full-house': 'Full House'
          };
          
          return {
            id: area.area,
            name: areaNames[area.area] || area.area,
            sizes: area.sizes
          };
        }
        
        // Already correct format or handle missing name
        return {
          id: area.id || area.area,
          name: area.name || area.area,
          sizes: area.sizes
        };
      });
      
      return {
        ...service,
        areas: fixedAreas
      };
    }
    
    return service;
  };

  const handleServiceChange = (serviceName) => {
    console.log('🎯 Service selection changed to:', serviceName);
    console.log('🔍 Available services:', services);
    
    setSelectedService(serviceName);
    // Reset area and size selections when changing service
    setSelectedAreas([]);
    setSelectedSizes({});
    
    // Set appropriate default duration for the service
    const serviceData = services.find(service => service.name === serviceName);
    console.log('📊 Selected service data:', serviceData);
    console.log('🏠 Service has areas:', !!serviceData?.areas);
    console.log('📋 Areas count:', serviceData?.areas?.length || 0);
    
    if (serviceData && serviceName !== 'House Cleaning') {
      // Ensure minDuration exists and is a valid number, default to 1
      const minDuration = serviceData.minDuration || serviceData.min_duration || 1;
      setSelectedDuration(minDuration);
      console.log('⏱️ Set duration for other service:', minDuration);
    } else {
      // Reset to default for House Cleaning or if service data is missing
      setSelectedDuration(1);
      console.log('🏠 Reset duration for House Cleaning');
    }
  };

  const handleAreaToggle = (areaId, checked) => {
    if (checked) {
      setSelectedAreas(prev => [...prev, areaId]);
      // Set default size to small when area is selected
      if (!selectedSizes[areaId]) {
        setSelectedSizes(prev => ({ ...prev, [areaId]: 'small' }));
      }
    } else {
      setSelectedAreas(prev => prev.filter(id => id !== areaId));
      // Remove size selection when area is deselected
      setSelectedSizes(prev => {
        const newSizes = { ...prev };
        delete newSizes[areaId];
        return newSizes;
      });
    }
  };

  const handleSizeChange = (areaId, size) => {
    setSelectedSizes(prev => ({ ...prev, [areaId]: size }));
  };

  const calculatePrice = () => {
    const serviceData = getSelectedServiceData();
    if (!serviceData) return 0;

    if (selectedService === 'House Cleaning' && selectedAreas.length > 0) {
      return selectedAreas.reduce((total, areaId) => {
        const area = serviceData.areas?.find(a => a.id === areaId);
        const size = selectedSizes[areaId] || 'small';
        return total + (area?.sizes?.[size]?.price || 0);
      }, 0);
    }

    // For other services, use base price multiplied by duration  
    if (selectedService !== 'House Cleaning') {
      // Use base_price if available, otherwise extract price more carefully
      let basePrice = serviceData.base_price;
      if (!basePrice) {
        // Extract price from string like "From $45" or "From $120"
        const priceStr = serviceData?.price || 'From $50';
        const matches = priceStr.match(/\$(\d+)(?:\.(\d+))?/);
        basePrice = matches ? parseFloat(matches[1] + (matches[2] ? '.' + matches[2] : '')) : 50;
      }
      
      const duration = selectedDuration || 1;
      
      // Simple multiplication since all services now have 1-hour minimum
      return basePrice * duration;
    }

    return 0;
  };

  const calculateDuration = () => {
    const serviceData = getSelectedServiceData();
    if (!serviceData) return 0;

    if (selectedService === 'House Cleaning' && selectedAreas.length > 0) {
      return selectedAreas.reduce((total, areaId) => {
        const area = serviceData.areas?.find(a => a.id === areaId);
        const size = selectedSizes[areaId] || 'small';
        return total + (area?.sizes?.[size]?.duration || 0);
      }, 0);
    }

    // Add null check for selectedDuration to prevent toString error
    return selectedDuration || 1;
  };

  const validateCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code');
      return;
    }

    const price = calculatePrice();
    if (price === 0) {
      toast.error('Please select a service first');
      return;
    }

    setValidatingCoupon(true);
    
    try {
      // Call actual PHP file directly
      const response = await fetch(`${BACKEND_URL}/api/coupons.php?action=validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: couponCode,
          total_amount: price
        })
      });

      const data = await response.json();
      
      if (data.valid) {
        setCouponValid(true);
        setCouponData(data);
        toast.success(data.message);
      } else {
        setCouponValid(false);
        setCouponData(null);
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error validating coupon:', error);
      toast.error('Failed to validate coupon');
      setCouponValid(false);
      setCouponData(null);
    } finally {
      setValidatingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setCouponValid(null);
    setCouponData(null);
  };

  const getFinalPrice = () => {
    const basePrice = calculatePrice();
    if (couponValid && couponData) {
      return couponData.final_amount;
    }
    return basePrice;
  };

  const getDiscountAmount = () => {
    if (couponValid && couponData) {
      return couponData.discount_amount;
    }
    return 0;
  };

  useEffect(() => {
    fetchServices();
    
    // Set up periodic refresh every 30 seconds to get updated prices and time slots
    const refreshInterval = setInterval(async () => {
      fetchServices(false); // Silent refresh for services
      
      // Also refresh time slots if a date is selected
      if (selectedDate) {
        const slots = await getAvailableSlots();
        setAvailableSlots(slots);
        console.log('🔄 Auto-refreshed time slots:', slots.length, 'slots available');
      }
    }, 30000);
    
    return () => clearInterval(refreshInterval);
  }, [selectedDate]); // Add selectedDate dependency

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    const fetchAvailableSlots = async () => {
      if (selectedDate) {
        const slots = await getAvailableSlots();
        setAvailableSlots(slots);
        // Reset selected time if it's no longer available
        if (selectedTime && !slots.includes(selectedTime)) {
          setSelectedTime('');
        }
      }
    };
    
    fetchAvailableSlots();
  }, [selectedDate]);

  const getAvailableSlots = async () => {
    if (!selectedDate) return [];
    
    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      
      console.log('🔍 Fetching time slots for date:', dateStr);
      console.log('🔗 Backend URL:', BACKEND_URL);
      
      if (BACKEND_URL) {
        // Call the actual PHP file directly (bypasses .htaccess routing)
        const url = `${BACKEND_URL}/api/available-slots.php?date=${dateStr}`;
        console.log('📞 Calling API:', url);
        
        const response = await fetch(url);
        console.log('📡 API Response status:', response.status, response.statusText);
        
        // Check HTTP status
        if (!response.ok) {
          console.error('❌ Available slots HTTP error:', response.status, response.statusText);
          console.log('⚠️ Falling back to mock slots due to HTTP error');
          const mockSlots = mockData.availableSlots[dateStr] || [];
          return mockSlots;
        }

        // Check content type
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          const text = await response.text();
          console.error('❌ Available slots: Received non-JSON response');
          console.error('Content-Type:', contentType);
          console.error('Response preview:', text.substring(0, 200));
          console.log('⚠️ Falling back to mock slots due to non-JSON response');
          const mockSlots = mockData.availableSlots[dateStr] || [];
          return mockSlots;
        }

        // Parse JSON
        const data = await response.json();
        console.log('✅ API Response data:', data);
        
        if (data.success && data.available_slots) {
          console.log('🎯 Using API slots:', data.available_slots.length, 'slots');
          return data.available_slots;
        }
      } else {
        console.log('⚠️ No BACKEND_URL found, using mock data');
      }
      
      // Fallback to mock data
      const mockSlots = mockData.availableSlots[dateStr] || [];
      console.log('🔄 Using mock slots:', mockSlots.length, 'slots');
      return mockSlots;
      
    } catch (error) {
      console.error('❌ Error fetching time slots:', error);
      const mockSlots = mockData.availableSlots[selectedDate.toISOString().split('T')[0]] || [];
      console.log('🔄 Using mock slots after error:', mockSlots.length, 'slots');
      return mockSlots;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedService || !selectedDate || !selectedTime || !formData.name || !formData.email || !formData.phone || !formData.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (selectedService === 'House Cleaning' && selectedAreas.length === 0) {
      toast.error("Please select at least one area for house cleaning");
      return;
    }

    if (!termsAccepted) {
      toast.error("Please accept the Terms and Conditions to proceed");
      return;
    }

    try {
      // Prepare booking data
      const bookingData = {
        service: selectedService,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        service_address: formData.address,
        service_date: selectedDate.toISOString().split('T')[0],
        service_time: selectedTime,
        selected_areas: selectedAreas,
        selected_sizes: selectedSizes,
        duration: calculateDuration(),
        estimated_cost: calculatePrice(),
        notes: formData.notes || "",
        coupon_code: couponValid ? couponCode : null,
        discount_amount: getDiscountAmount(),
        final_cost: getFinalPrice()
      };

      console.log('Submitting booking data:', bookingData);

      // For now, we'll use mock functionality until backend is ready
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      
      if (BACKEND_URL) {
        // Try to send to backend - call actual PHP file directly
        const response = await fetch(`${BACKEND_URL}/api/bookings.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingData),
        });

        if (response.ok) {
          const result = await response.json();
          toast.success(`Booking request submitted successfully! Booking ID: ${result.booking_id}. We will review and confirm your booking shortly.`);
          
          // Redirect to thank you page
          navigate('/thank-you', { 
            state: { bookingData: bookingData } 
          });
          return;
        } else {
          throw new Error('Backend booking failed');
        }
      } else {
        // Mock submission for development
        console.log('Mock booking submission:', bookingData);
        
        // Simulate blocking the time slot
        const dateStr = selectedDate.toISOString().split('T')[0];
        if (mockData.availableSlots[dateStr]) {
          const slotIndex = mockData.availableSlots[dateStr].indexOf(selectedTime);
          if (slotIndex > -1) {
            mockData.availableSlots[dateStr].splice(slotIndex, 1);
          }
        }
        
        toast.success("Booking confirmed! We'll send you a confirmation email shortly. (Mock mode - no actual emails sent)");
        
        // Redirect to thank you page
        navigate('/thank-you', { 
          state: { bookingData: bookingData } 
        });
        return;
      }
      
      // Reset form
      setSelectedService('');
      setSelectedDate(null);
      setSelectedTime('');
      setSelectedAreas([]);
      setSelectedSizes({});
      setSelectedDuration(1);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        notes: ''
      });
      setTermsAccepted(false);
      
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error("Failed to submit booking. Please try again or contact support.");
    }
  };

  const isDisabled = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of today
    
    // Disable past dates
    if (date < today) return true;
    
    // Allow all future dates (availability will be checked when fetching time slots)
    return false;
  };

  const bookingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Book Home Services",
    "description": "Book professional home services online including house cleaning, lawn care, and moving assistance in Vancouver BC",
    "url": "https://myhomebuddy.ca/booking",
    "mainEntity": {
      "@type": "Service",
      "name": "Home Service Booking",
      "provider": {
        "@type": "LocalBusiness",
        "name": "HomeBuddy Services"
      },
      "areaServed": "Vancouver, BC",
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://myhomebuddy.ca/booking",
        "serviceName": "Online Booking System"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <SEO 
        title="Book Home Services Online Vancouver BC - House Cleaning, Lawn Care | HomeBuddy"
        description="Book professional home services online in Vancouver BC. Schedule house cleaning from $20, lawn care, moving assistance. Same-day availability. Trusted local professionals."
        keywords="book homebuddy services, homebuddy booking vancouver, home buddy appointment, book home buddy services, book home services Vancouver, online home service booking Vancouver BC, schedule house cleaning Vancouver, book lawn care Vancouver, home service appointment booking"
        url="https://myhomebuddy.ca/booking"
        structuredData={bookingStructuredData}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Book Your Service
            </h1>
            <p className="text-xl text-gray-600">
              Schedule professional home services at your convenience
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl">Service Details</CardTitle>
                  <CardDescription>Fill in your information to book a service</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Service Selection */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="service-select" className="text-base font-medium">Select Service *</Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => fetchServices(true)}
                          className="text-xs"
                        >
                          🔄 Refresh Prices
                        </Button>
                      </div>
                      <Select value={selectedService} onValueChange={handleServiceChange}>
                        <SelectTrigger id="service-select" className="h-12">
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service.id} value={service.name}>
                              <div className="flex justify-between items-center w-full">
                                <span>{service.name}</span>
                                <Badge variant="secondary" className="ml-2">{service.price}</Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Area Selection for House Cleaning */}
                    {selectedService === 'House Cleaning' && (
                      <div className="space-y-4 p-4 bg-amber-50 rounded-lg border border-amber-200" style={{display: 'block !important', visibility: 'visible !important'}}>
                        <Label className="text-base font-medium text-amber-800">Select Areas to Clean *</Label>
                        <div className="space-y-4">
                          {getSelectedServiceData()?.areas?.map((area) => (
                            <div key={area.id} className="border rounded-lg bg-white" style={{display: 'block !important'}}>
                              <div className="p-3">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Checkbox
                                    id={area.id}
                                    checked={selectedAreas.includes(area.id)}
                                    onCheckedChange={(checked) => handleAreaToggle(area.id, checked)}
                                  />
                                  <Label htmlFor={area.id} className="font-medium text-lg cursor-pointer">
                                    {area.name}
                                  </Label>
                                </div>
                                
                                {selectedAreas.includes(area.id) && (
                                  <div className="ml-6 space-y-3">
                                    <Label className="text-sm font-medium text-gray-700">Select Size:</Label>
                                    <div className="grid grid-cols-3 gap-2">
                                      {Object.entries(area.sizes).map(([sizeKey, sizeData]) => (
                                        <button
                                          key={sizeKey}
                                          type="button"
                                          onClick={() => handleSizeChange(area.id, sizeKey)}
                                          className={`p-3 text-center border rounded-lg transition-all ${
                                            selectedSizes[area.id] === sizeKey
                                              ? 'border-amber-500 bg-amber-50 text-amber-700'
                                              : 'border-gray-200 hover:border-amber-300 hover:bg-amber-25'
                                          }`}
                                        >
                                          <div className="font-medium capitalize">{sizeKey}</div>
                                          <div className="text-xs text-gray-600 mt-1">{sizeData.sqft}</div>
                                          <div className="text-sm font-semibold text-emerald-600 mt-1">
                                            ${sizeData.price}
                                          </div>
                                          <div className="text-xs text-gray-500">
                                            {sizeData.duration === 0.75 ? '45min' : `${sizeData.duration}h`}
                                          </div>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        {selectedAreas.length > 0 && (
                          <div className="bg-amber-100 p-4 rounded-lg">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-amber-800 font-medium">
                                  Selected Areas: {selectedAreas.length}
                                </p>
                                <p className="text-amber-700 text-sm">
                                  Total Duration: {calculateDuration() === 0.75 ? '45min' : `${calculateDuration()}h`}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-amber-600">
                                  ${calculatePrice()}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Duration Selection for Other Services */}
                    {selectedService && selectedService !== 'House Cleaning' && (
                      <div className="space-y-2" key={`duration-${selectedService}-${services.find(s => s.name === selectedService)?.base_price || 'default'}`}>
                        <div className="flex items-center justify-between">
                          <Label htmlFor="duration-select" className="text-base font-medium">Service Duration *</Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              fetchServices(true);
                              // Force re-render of duration section
                              setSelectedDuration(1);
                            }}
                            className="text-xs"
                          >
                            🔄 Refresh Duration Prices
                          </Button>
                        </div>
                        <Select 
                          value={(selectedDuration || 1).toString()} 
                          onValueChange={(value) => setSelectedDuration(parseInt(value) || 1)}
                          key={`duration-select-${services.find(s => s.name === selectedService)?.base_price || 'default'}`}
                        >
                          <SelectTrigger id="duration-select" className="h-12">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ 
                              length: Math.max(1, (getSelectedServiceData()?.maxDuration || getSelectedServiceData()?.max_duration || 3) - (getSelectedServiceData()?.minDuration || getSelectedServiceData()?.min_duration || 1) + 1)
                            }, (_, i) => {
                              const serviceData = getSelectedServiceData();
                              const minDuration = serviceData?.minDuration || serviceData?.min_duration || 1;
                              const hours = minDuration + i;
                              
                              // Use base_price if available, otherwise extract price more carefully
                              let basePrice = serviceData?.base_price;
                              if (!basePrice) {
                                // Extract price from string like "From $45" or "From $120"
                                const priceStr = serviceData?.price || 'From $50';
                                const matches = priceStr.match(/\$(\d+)(?:\.(\d+))?/);
                                basePrice = matches ? parseFloat(matches[1] + (matches[2] ? '.' + matches[2] : '')) : 50;
                              }
                              
                              // Simple multiplication since all services now have 1-hour minimum
                              const price = basePrice * hours;
                              
                              return (
                                <SelectItem key={`${hours}-${basePrice}`} value={hours.toString()}>
                                  <div className="flex justify-between items-center w-full">
                                    <span>{hours} hour{hours > 1 ? 's' : ''}</span>
                                    <Badge variant="secondary" className="ml-2">
                                      ${price}
                                    </Badge>
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                        {(selectedDuration || 0) > 0 && (
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <p className="text-blue-800 font-medium">
                              Duration: {selectedDuration || 1} hour{(selectedDuration || 1) > 1 ? 's' : ''} | Estimated Cost: ${calculatePrice()}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Personal Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-base font-medium">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter your full name"
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-base font-medium">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="Enter your email"
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-base font-medium">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="(555) 123-4567"
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address" className="text-base font-medium">Service Address *</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          placeholder="Enter service address"
                          className="h-12"
                        />
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes" className="text-base font-medium">Special Instructions (Optional)</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        placeholder="Any special instructions or requests..."
                        rows={3}
                      />
                    </div>

                    {/* Terms and Conditions */}
                    <div className="flex items-start space-x-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <Checkbox
                        id="terms"
                        checked={termsAccepted}
                        onCheckedChange={setTermsAccepted}
                        className="mt-1"
                      />
                      <div className="flex flex-col space-y-1">
                        <Label 
                          htmlFor="terms" 
                          className="text-sm font-medium text-gray-900 cursor-pointer"
                        >
                          I accept the Terms and Conditions *
                        </Label>
                        <p className="text-xs text-gray-600">
                          By checking this box, you agree to our{' '}
                          <a 
                            href="/terms" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-amber-600 hover:text-amber-700 underline font-medium"
                          >
                            Terms and Conditions
                          </a>
                          {' '}and{' '}
                          <a 
                            href="/privacy" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-amber-600 hover:text-amber-700 underline font-medium"
                          >
                            Privacy Policy
                          </a>
                          .
                        </p>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white h-12 text-lg font-semibold"
                    >
                      Confirm Booking
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Date & Time Selection */}
            <div className="space-y-6">
              {/* Calendar */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CalendarIcon size={20} />
                    <span>Select Date</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={isDisabled}
                    className="rounded-md border-0"
                  />
                </CardContent>
              </Card>

              {/* Time Slots */}
              {selectedDate && (
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Clock size={20} />
                        <span>Available Times</span>
                      </CardTitle>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          console.log('🔄 Manually refreshing time slots...');
                          const slots = await getAvailableSlots();
                          setAvailableSlots(slots);
                        }}
                        className="text-xs"
                      >
                        🔄 Refresh Time Slots
                      </Button>
                    </div>
                    <CardDescription>
                      {selectedDate.toDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {availableSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          className={`h-10 ${selectedTime === time ? 'bg-emerald-600 hover:bg-emerald-700' : 'hover:bg-emerald-50 hover:border-emerald-600'}`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                    {availableSlots.length === 0 && (
                      <p className="text-gray-500 text-center py-4">
                        No available slots for this date
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Booking Summary */}
              {selectedService && selectedDate && selectedTime && (
                <Card className="shadow-lg border-0 bg-emerald-50">
                  <CardHeader>
                    <CardTitle className="text-emerald-800">Booking Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <User size={16} className="text-emerald-600" />
                      <span className="font-medium">{selectedService}</span>
                    </div>
                    
                    {/* Show selected areas for house cleaning */}
                    {selectedService === 'House Cleaning' && selectedAreas.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-emerald-700">Selected Areas:</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedAreas.map(areaId => {
                            const area = getSelectedServiceData()?.areas?.find(a => a.id === areaId);
                            return area ? (
                              <Badge key={areaId} variant="secondary" className="text-xs">
                                {area.name}
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}

                    {/* Show duration for other services */}
                    {selectedService && selectedService !== 'House Cleaning' && selectedDuration > 0 && (
                      <div className="flex items-center space-x-2">
                        <Clock size={16} className="text-emerald-600" />
                        <span className="text-sm">Duration: {selectedDuration} hour{selectedDuration > 1 ? 's' : ''}</span>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <CalendarIcon size={16} className="text-emerald-600" />
                      <span>{selectedDate.toDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock size={16} className="text-emerald-600" />
                      <span>{selectedTime}</span>
                    </div>
                    
                    {/* Coupon Code Section */}
                    {calculatePrice() > 0 && (
                      <div className="border-t pt-3 mt-3">
                        <Label className="text-sm font-medium text-gray-700 mb-2 block">
                          Have a Coupon Code?
                        </Label>
                        
                        <div className="flex gap-2">
                          <Input
                            type="text"
                            placeholder="Enter coupon code"
                            value={couponCode}
                            onChange={(e) => {
                              setCouponCode(e.target.value.toUpperCase());
                              if (couponValid !== null) {
                                setCouponValid(null);
                                setCouponData(null);
                              }
                            }}
                            className={`flex-1 uppercase ${
                              couponValid === true ? 'border-green-500' : 
                              couponValid === false ? 'border-red-500' : ''
                            }`}
                            disabled={validatingCoupon}
                          />
                          <Button
                            type="button"
                            onClick={validateCoupon}
                            disabled={validatingCoupon || !couponCode.trim()}
                            className="bg-amber-600 hover:bg-amber-700"
                          >
                            {validatingCoupon ? 'Checking...' : 'Apply'}
                          </Button>
                        </div>

                        {couponValid === true && couponData && (
                          <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded flex items-center justify-between">
                            <span className="text-sm text-green-700 font-medium">
                              ✓ {couponData.discount_percentage}% discount applied
                            </span>
                            <button
                              type="button"
                              onClick={removeCoupon}
                              className="text-xs text-red-600 hover:text-red-700 font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        )}

                        {couponValid === false && (
                          <p className="mt-2 text-sm text-red-600">
                            ✗ Invalid or expired coupon code
                          </p>
                        )}
                      </div>
                    )}

                    {/* Price Summary */}
                    {calculatePrice() > 0 && (
                      <div className="border-t pt-3 mt-3 space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-medium">${calculatePrice().toFixed(2)}</span>
                        </div>
                        
                        {couponValid && couponData && (
                          <div className="flex justify-between items-center text-sm text-green-600">
                            <span>Discount ({couponData.discount_percentage}%):</span>
                            <span className="font-medium">-${getDiscountAmount().toFixed(2)}</span>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center pt-2 border-t">
                          <span className="font-bold text-emerald-800">Total:</span>
                          <span className="text-2xl font-bold text-emerald-600">
                            ${getFinalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                    
                    {formData.address && (
                      <div className="flex items-start space-x-2">
                        <MapPin size={16} className="text-emerald-600 mt-0.5" />
                        <span className="text-sm">{formData.address}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}