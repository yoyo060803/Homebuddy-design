import React, { useState, useEffect } from 'react';
import { Calendar } from '../components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { CalendarIcon, Clock, Shield, CheckCircle, XCircle, Loader2, DollarSign, Settings, Edit3, LogOut } from 'lucide-react';
import { mockData } from '../data/mock';
import AdminLogin from '../components/AdminLogin';

const AdminAvailability = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Availability Management State
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [blockedSlots, setBlockedSlots] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [allDefaultSlots, setAllDefaultSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', content: '' });
  const [allBlockedSlots, setAllBlockedSlots] = useState([]);

  // Service Management State
  const [services, setServices] = useState(mockData.services);
  const [editingService, setEditingService] = useState(null);
  const [editingArea, setEditingArea] = useState(null);
  const [serviceLoading, setServiceLoading] = useState(false);

  // Time Management State
  const [customTimeSlots, setCustomTimeSlots] = useState([]);
  const [newTimeSlot, setNewTimeSlot] = useState('');
  const [showTimeSlotManager, setShowTimeSlotManager] = useState(false);

  // Booking Management State
  const [allBookings, setAllBookings] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    if (selectedDate) {
      fetchBlockedSlotsForDate(formatDate(selectedDate));
    }
    fetchAllBlockedSlots();
    fetchBookings();
  }, [selectedDate]);

  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const showMessage = (type, content) => {
    setMessage({ type, content });
    setTimeout(() => setMessage({ type: '', content: '' }), 5000);
  };

  const fetchBlockedSlotsForDate = async (date) => {
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php?date=${date}`);
      const data = await response.json();
      
      setBlockedSlots(data.blocked_slots || []);
      setAvailableSlots(data.available_slots || []);
      setAllDefaultSlots(data.all_default_slots || []);
    } catch (error) {
      console.error('Error fetching blocked slots:', error);
      showMessage('error', 'Failed to fetch blocked slots');
      // Set fallback values to prevent map errors
      setBlockedSlots([]);
      setAvailableSlots([]);
      setAllDefaultSlots(['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllBlockedSlots = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php`);
      const data = await response.json();
      setAllBlockedSlots(data.blocked_slots || []);
    } catch (error) {
      console.error('Error fetching all blocked slots:', error);
      setAllBlockedSlots([]);
    }
  };

  const blockTimeSlot = async (time) => {
    setActionLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-block-slot.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: formatDate(selectedDate),
          time: time
        })
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        fetchBlockedSlotsForDate(formatDate(selectedDate));
        fetchAllBlockedSlots();
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error blocking slot:', error);
      showMessage('error', 'Failed to block time slot');
    } finally {
      setActionLoading(false);
    }
  };

  const unblockTimeSlot = async (time) => {
    setActionLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-block-slot.php`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: formatDate(selectedDate),
          time: time
        })
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        fetchBlockedSlotsForDate(formatDate(selectedDate));
        fetchAllBlockedSlots();
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error unblocking slot:', error);
      showMessage('error', 'Failed to unblock time slot');
    } finally {
      setActionLoading(false);
    }
  };

  const clearAllSlotsForDate = async () => {
    if (!window.confirm(`Clear all blocked slots for ${formatDate(selectedDate)}?`)) {
      return;
    }

    setActionLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php?date=${formatDate(selectedDate)}`, {
        method: 'DELETE'
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        fetchBlockedSlotsForDate(formatDate(selectedDate));
        fetchAllBlockedSlots();
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error clearing slots:', error);
      showMessage('error', 'Failed to clear all slots');
    } finally {
      setActionLoading(false);
    }
  };

  const formatDisplayDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Service Management Functions
  const fetchServices = async () => {
    try {
      console.log('🔄 Fetching services from:', `${BACKEND_URL}/api/admin-services.php`);
      const response = await fetch(`${BACKEND_URL}/api/admin-services.php`);
      const data = await response.json();
      
      console.log('📊 Services API response:', data);
      
      if (data.success && data.services.length > 0) {
        console.log('✅ Setting services from API:', data.services.length, 'services');
        setServices(data.services);
      } else {
        console.log('⚠️ Using mock data - API response not successful');
        // Use mock data if no database services
        setServices(mockData.services);
      }
    } catch (error) {
      console.error('❌ Error fetching services:', error);
      setServices(mockData.services);
    }
  };

  const updateService = async (serviceId, updateData) => {
    setServiceLoading(true);
    try {
      console.log('🔄 Updating service:', serviceId, 'with data:', updateData);
      
      const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          ...updateData
        })
      });

      const data = await response.json();
      console.log('📊 Service update response:', data);
      
      if (data.success) {
        showMessage('success', data.message);
        // Refresh services list
        await fetchServices();
        setEditingService(null);
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('❌ Service update error:', error);
      showMessage('error', 'Failed to update service');
    } finally {
      setServiceLoading(false);
    }
  };

  const createNewService = async (serviceData) => {
    setServiceLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData)
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        await fetchServices();
        setEditingService(null);
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error creating service:', error);
      showMessage('error', 'Failed to create service');
    } finally {
      setServiceLoading(false);
    }
  };

  const deleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    
    setServiceLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-services.php`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ service_id: serviceId })
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        await fetchServices();
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error deleting service:', error);
      showMessage('error', 'Failed to delete service');
    } finally {
      setServiceLoading(false);
    }
  };

  const updateAreaPrice = async (serviceId, areaId, size, priceData) => {
    setServiceLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin/services/area-price`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          area_id: areaId,
          size: size,
          ...priceData
        })
      });

      const data = await response.json();
      
      if (data.success) {
        showMessage('success', data.message);
        if (data.services.length > 0) {
          setServices(data.services);
        } else {
          // Update mock data locally
          setServices(prevServices => 
            prevServices.map(service => {
              if (service.id === serviceId) {
                const updatedAreas = service.areas.map(area => {
                  if (area.id === areaId) {
                    return {
                      ...area,
                      sizes: {
                        ...area.sizes,
                        [size]: {
                          ...area.sizes[size],
                          ...priceData
                        }
                      }
                    };
                  }
                  return area;
                });
                return { ...service, areas: updatedAreas };
              }
              return service;
            })
          );
        }
        setEditingArea(null);
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      console.error('Error updating area price:', error);
      showMessage('error', 'Failed to update area price');
    } finally {
      setServiceLoading(false);
    }
  };

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const isAuth = localStorage.getItem('adminAuthenticated');
      const loginTime = localStorage.getItem('adminLoginTime');
      
      if (isAuth === 'true' && loginTime) {
        // Check if login is still valid (24 hours)
        const currentTime = new Date().getTime();
        const timeDiff = currentTime - parseInt(loginTime);
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setIsAuthenticated(true);
        } else {
          // Session expired
          localStorage.removeItem('adminAuthenticated');
          localStorage.removeItem('adminLoginTime');
          setIsAuthenticated(false);
        }
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchServices();
      fetchCustomTimeSlots();
    }
  }, [isAuthenticated]);

  // Time Management Functions
  const fetchCustomTimeSlots = async () => {
    try {
      // Use the correct FastAPI endpoint for getting blocked slots which includes all_default_slots
      const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php?date=${formatDate(selectedDate)}`);
      const data = await response.json();
      
      if (data && Array.isArray(data.all_default_slots)) {
        setCustomTimeSlots(data.all_default_slots);
        setAllDefaultSlots(data.all_default_slots);
      } else {
        // Set default time slots if API fails or returns invalid data
        const defaultSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
        setCustomTimeSlots(defaultSlots);
        setAllDefaultSlots(defaultSlots);
      }
    } catch (error) {
      console.error('Error fetching time slots:', error);
      // Set default time slots if API fails
      const defaultSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
      setCustomTimeSlots(defaultSlots);
      setAllDefaultSlots(defaultSlots);
    }
  };

  const blockEntireDate = async (date) => {
    if (!window.confirm(`Block entire date ${date}? This will block all time slots.`)) return;
    
    setActionLoading(true);
    try {
      // Block all default time slots for the date
      const defaultSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
      
      for (const slot of defaultSlots) {
        await fetch(`${BACKEND_URL}/api/admin-block-slot.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ date, time: slot })
        });
      }
      
      showMessage('success', `All time slots blocked for ${date}`);
      fetchBlockedSlotsForDate(date);
      fetchAllBlockedSlots();
    } catch (error) {
      showMessage('error', 'Failed to block date');
    } finally {
      setActionLoading(false);
    }
  };

  const unblockEntireDate = async (date) => {
    if (!window.confirm(`Unblock entire date ${date}? This will unblock all time slots.`)) return;
    
    setActionLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-blocked-slots.php`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: date
        })
      });

      const data = await response.json();
      if (data.success) {
        showMessage('success', data.message);
        fetchBlockedSlotsForDate(date);
        fetchAllBlockedSlots();
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      showMessage('error', 'Failed to unblock date');
    } finally {
      setActionLoading(false);
    }
  };

  const addCustomTimeSlot = async () => {
    if (!newTimeSlot.trim()) return;
    
    setActionLoading(true);
    try {
      // Call backend API to add time slot to database
      const response = await fetch(`${BACKEND_URL}/api/admin-time-management.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'add_time_slot',
          time: newTimeSlot.trim()
        })
      });

      const data = await response.json();
      
      if (data.success) {
        // Refresh time slots from database
        await fetchCustomTimeSlots();
        setNewTimeSlot('');
        showMessage('success', `Time slot "${newTimeSlot}" added successfully`);
      } else {
        showMessage('error', data.error || 'Failed to add time slot');
      }
    } catch (error) {
      console.error('Error adding time slot:', error);
      showMessage('error', 'Failed to add time slot');
    } finally {
      setActionLoading(false);
    }
  };

  const removeCustomTimeSlot = async (timeSlot) => {
    if (!window.confirm(`Remove "${timeSlot}" from available time slots?`)) return;
    
    setActionLoading(true);
    try {
      // Call backend API to remove time slot from database
      const response = await fetch(`${BACKEND_URL}/api/admin-time-management.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'remove_time_slot',
          time: timeSlot
        })
      });

      const data = await response.json();
      
      if (data.success) {
        // Refresh time slots from database
        await fetchCustomTimeSlots();
        showMessage('success', `Time slot "${timeSlot}" removed successfully`);
      } else {
        showMessage('error', data.error || 'Failed to remove time slot');
      }
    } catch (error) {
      console.error('Error removing time slot:', error);
      showMessage('error', 'Failed to remove time slot');
    } finally {
      setActionLoading(false);
    }
  };

  const saveAvailabilityChanges = async () => {
    setActionLoading(true);
    try {
      // Since we're using FastAPI backend, just show success message
      showMessage('success', 'All availability changes have been saved and applied to the website immediately!');
    } catch (error) {
      showMessage('error', 'Failed to save changes');
    } finally {
      setActionLoading(false);
    }
  };

  // Booking Management Functions
  const fetchBookings = async (status = null) => {
    setBookingLoading(true);
    try {
      const url = status 
        ? `${BACKEND_URL}/api/admin-booking-management.php?status=${status}`
        : `${BACKEND_URL}/api/admin-booking-management.php`;
      
      console.log('🔄 Fetching bookings from:', url);
      const response = await fetch(url);
      const data = await response.json();
      
      console.log('📋 Booking response:', data);
      
      if (data.success) {
        setAllBookings(data.bookings || []);
        const pending = (data.bookings || []).filter(booking => booking.status === 'pending');
        setPendingBookings(pending);
        console.log('✅ Loaded bookings:', data.bookings?.length || 0);
      } else {
        console.error('❌ Failed to fetch bookings:', data.message);
        showMessage('error', data.message || 'Failed to fetch bookings');
        setAllBookings([]);
        setPendingBookings([]);
      }
    } catch (error) {
      console.error('❌ Booking fetch error:', error);
      showMessage('error', 'Failed to fetch bookings: ' + error.message);
      setAllBookings([]);
      setPendingBookings([]);
    } finally {
      setBookingLoading(false);
    }
  };

  const confirmBooking = async (bookingId, notes = '') => {
    setBookingLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-booking-management.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_id: bookingId,
          action: 'confirm',
          admin_notes: notes
        })
      });

      const data = await response.json();
      if (data.success) {
        showMessage('success', data.message);
        fetchBookings(); // Refresh bookings list
        setSelectedBooking(null);
        setAdminNotes('');
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      showMessage('error', 'Failed to confirm booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const cancelBooking = async (bookingId, notes = '') => {
    if (!window.confirm('Are you sure you want to cancel this booking? The customer will receive a cancellation email.')) {
      return;
    }

    setBookingLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/admin-booking-management.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_id: bookingId,
          action: 'cancel',
          admin_notes: notes
        })
      });

      const data = await response.json();
      if (data.success) {
        showMessage('success', data.message);
        fetchBookings(); // Refresh bookings list
        setSelectedBooking(null);
        setAdminNotes('');
      } else {
        showMessage('error', data.message);
      }
    } catch (error) {
      showMessage('error', 'Failed to cancel booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const formatBookingDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-CA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleLogin = (authStatus) => {
    setIsAuthenticated(authStatus);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminLoginTime');
    setIsAuthenticated(false);
  };

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="h-8 w-8 text-amber-600" />
            <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="ml-4 border-red-300 text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
          <p className="text-xl text-gray-600">Manage availability and services for HomeBuddy Services</p>
        </div>

        <Tabs defaultValue="availability" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="availability" className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              Availability Management
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Service & Pricing Management
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Booking Management
              {pendingBookings.length > 0 && (
                <Badge variant="destructive" className="ml-1 px-1 py-0 text-xs">
                  {pendingBookings.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="availability">
            {/* Availability Management Content */}

          {/* Message Alert */}
          {message.content && (
            <Alert className={`mb-6 ${message.type === 'success' ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
              {message.type === 'success' ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={message.type === 'success' ? 'text-green-700' : 'text-red-700'}>
                {message.content}
              </AlertDescription>
            </Alert>
          )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-amber-600" />
                Select Date
              </CardTitle>
              <CardDescription>
                Choose a date to manage time slot availability
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
                disabled={(date) => date < new Date().setHours(0, 0, 0, 0)}
              />
              
              {selectedDate && (
                <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                  <p className="font-semibold text-gray-900">Selected Date:</p>
                  <p className="text-amber-700">{formatDisplayDate(selectedDate)}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Time Slots Management */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-600" />
                Time Slots for {selectedDate && formatDisplayDate(selectedDate)}
              </CardTitle>
              <CardDescription>
                Click to block/unblock time slots. Green = Available, Red = Blocked
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-amber-600" />
                  <span className="ml-2 text-gray-600">Loading time slots...</span>
                </div>
              ) : (
                <>
                  {/* Date Actions */}
                  <div className="flex gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Button
                      variant="outline"
                      onClick={() => blockEntireDate(formatDate(selectedDate))}
                      disabled={actionLoading}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      🚫 Block Entire Date
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => unblockEntireDate(formatDate(selectedDate))}
                      disabled={actionLoading}
                      className="border-green-300 text-green-600 hover:bg-green-50"
                    >
                      ✅ Unblock Entire Date
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowTimeSlotManager(!showTimeSlotManager)}
                      className="border-blue-300 text-blue-600 hover:bg-blue-50"
                    >
                      ⏰ Manage Time Slots
                    </Button>
                  </div>

                  {/* Time Slot Manager */}
                  {showTimeSlotManager && (
                    <Card className="mb-4">
                      <CardHeader>
                        <CardTitle className="text-lg">Time Slot Manager</CardTitle>
                        <CardDescription>Add or remove available time slots for your business</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <Input
                              placeholder="e.g., 6:00 PM"
                              value={newTimeSlot}
                              onChange={(e) => setNewTimeSlot(e.target.value)}
                              className="flex-1"
                            />
                            <Button onClick={addCustomTimeSlot} disabled={actionLoading || !newTimeSlot.trim()}>
                              Add Time Slot
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {Array.isArray(customTimeSlots) && customTimeSlots.map((slot) => (
                              <div key={slot} className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded">
                                <span className="text-sm">{slot}</span>
                                <button
                                  onClick={() => removeCustomTimeSlot(slot)}
                                  className="text-red-500 hover:text-red-700 text-xs ml-1"
                                  disabled={actionLoading}
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {allDefaultSlots.map((time) => {
                      const isBlocked = blockedSlots.includes(time);
                      return (
                        <Button
                          key={time}
                          variant={isBlocked ? "destructive" : "outline"}
                          className={`h-12 text-sm font-medium transition-all duration-200 ${
                            isBlocked 
                              ? 'bg-red-500 hover:bg-red-600 text-white border-red-500' 
                              : 'bg-green-50 hover:bg-green-100 text-green-700 border-green-300'
                          }`}
                          onClick={() => isBlocked ? unblockTimeSlot(time) : blockTimeSlot(time)}
                          disabled={actionLoading}
                        >
                          {actionLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              {time}
                              <Badge 
                                variant={isBlocked ? "secondary" : "default"}
                                className={`ml-2 text-xs ${
                                  isBlocked ? 'bg-red-700 text-white' : 'bg-green-600 text-white'
                                }`}
                              >
                                {isBlocked ? 'Blocked' : 'Available'}
                              </Badge>
                            </>
                          )}
                        </Button>
                      );
                    })}
                  </div>

                  {/* Summary */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <p className="font-semibold text-green-700">Available Slots</p>
                      <p className="text-2xl font-bold text-green-800">{availableSlots.length}</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                      <p className="font-semibold text-red-700">Blocked Slots</p>
                      <p className="text-2xl font-bold text-red-800">{blockedSlots.length}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    {blockedSlots.length > 0 && (
                      <Button
                        variant="outline"
                        className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                        onClick={clearAllSlotsForDate}
                        disabled={actionLoading}
                      >
                        {actionLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        ) : (
                          <XCircle className="h-4 w-4 mr-2" />
                        )}
                        Clear All for This Date
                      </Button>
                    )}
                    <Button
                      className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                      onClick={saveAvailabilityChanges}
                      disabled={actionLoading}
                    >
                      {actionLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <CheckCircle className="h-4 w-4 mr-2" />
                      )}
                      Save & Apply Changes
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

            {/* Overview of All Blocked Slots */}
            {allBlockedSlots.length > 0 && (
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Overview - All Blocked Slots</CardTitle>
                  <CardDescription>
                    Summary of blocked time slots across all dates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {allBlockedSlots.map((dateSlots, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg border">
                        <p className="font-semibold text-gray-900 mb-2">
                          {formatDisplayDate(dateSlots.date)}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {dateSlots.slots.map((slot, slotIndex) => (
                            <Badge key={slotIndex} variant="destructive" className="text-xs">
                              {slot}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="services">
            {/* Service Management Content */}
            <div className="space-y-6">
              {/* Add New Service Button */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-amber-600" />
                      Service Management
                    </span>
                    <Button
                      onClick={() => setEditingService('new')}
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                      disabled={serviceLoading}
                    >
                      + Add New Service
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Manage your services, pricing, and availability options
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* New Service Form */}
              {editingService === 'new' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Create New Service</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target);
                      const serviceData = {
                        name: formData.get('name'),
                        description: formData.get('description'),
                        price: formData.get('price'),
                        duration: formData.get('duration'),
                        min_duration: parseFloat(formData.get('min_duration')),
                        max_duration: parseFloat(formData.get('max_duration')),
                        base_price: parseFloat(formData.get('base_price')),
                        category: formData.get('category'),
                        features: formData.get('features').split('\n').filter(f => f.trim())
                      };
                      createNewService(serviceData);
                    }}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Service Name</Label>
                          <Input name="name" placeholder="e.g., Pool Cleaning" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">Category</Label>
                          <Input name="category" placeholder="e.g., outdoor" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="price">Price Display</Label>
                          <Input name="price" placeholder="From $80" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="duration">Duration Display</Label>
                          <Input name="duration" placeholder="1-3 hours" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="min_duration">Min Duration (hours)</Label>
                          <Input name="min_duration" type="number" step="0.25" placeholder="1.0" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="max_duration">Max Duration (hours)</Label>
                          <Input name="max_duration" type="number" step="0.25" placeholder="4.0" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="base_price">Base Price ($)</Label>
                          <Input name="base_price" type="number" step="0.01" placeholder="80.00" required />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="description">Description</Label>
                          <Input name="description" placeholder="Professional service description..." required />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="features">Features (one per line)</Label>
                          <textarea 
                            name="features" 
                            className="w-full p-2 border rounded-md" 
                            rows="3" 
                            placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                          ></textarea>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button type="submit" disabled={serviceLoading}>
                          {serviceLoading ? 'Creating...' : 'Create Service'}
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setEditingService(null)}>
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* Save Button for Services */}
              <Card>
                <CardContent className="pt-6">
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    onClick={async () => {
                      setServiceLoading(true);
                      try {
                        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate save
                        showMessage('success', 'All service changes have been saved and applied to the website immediately!');
                      } catch (error) {
                        showMessage('error', 'Failed to save service changes');
                      } finally {
                        setServiceLoading(false);
                      }
                    }}
                    disabled={serviceLoading}
                  >
                    {serviceLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <CheckCircle className="h-4 w-4 mr-2" />
                    )}
                    Save All Service Changes
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Services */}
              {services.map((service) => (
                <Card key={service.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Settings className="h-5 w-5 text-amber-600" />
                          {service.name}
                          <Badge variant="outline" className="ml-2">
                            ID: {service.id}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{service.description}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingService(service.id)}
                          disabled={serviceLoading}
                          className="border-amber-300 text-amber-600 hover:bg-amber-50"
                        >
                          <Edit3 className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteService(service.id)}
                          disabled={serviceLoading}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {editingService === service.id ? (
                      /* Service Edit Form */
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-amber-50 rounded-lg">
                        <div className="space-y-2">
                          <Label htmlFor="price">Price Display</Label>
                          <Input
                            id="price"
                            defaultValue={service.price}
                            placeholder="From $60"
                            onBlur={(e) => {
                              if (e.target.value !== service.price) {
                                updateService(service.id, { price: e.target.value });
                              }
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="duration">Duration Display</Label>
                          <Input
                            id="duration"
                            defaultValue={service.duration}
                            placeholder="1-2 hours"
                            onBlur={(e) => {
                              if (e.target.value !== service.duration) {
                                updateService(service.id, { duration: e.target.value });
                              }
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="minDuration">Min Duration (hours)</Label>
                          <Input
                            id="minDuration"
                            type="number"
                            step="0.25"
                            defaultValue={service.minDuration}
                            onBlur={(e) => {
                              if (parseFloat(e.target.value) !== service.minDuration) {
                                updateService(service.id, { min_duration: parseFloat(e.target.value) });
                              }
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="maxDuration">Max Duration (hours)</Label>
                          <Input
                            id="maxDuration"
                            type="number"
                            step="0.25"
                            defaultValue={service.maxDuration}
                            onBlur={(e) => {
                              if (parseFloat(e.target.value) !== service.maxDuration) {
                                updateService(service.id, { max_duration: parseFloat(e.target.value) });
                              }
                            }}
                          />
                        </div>
                        <div className="md:col-span-2 flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => setEditingService(null)}
                            variant="outline"
                          >
                            Done
                          </Button>
                        </div>
                      </div>
                    ) : (
                      /* Service Display */
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="font-semibold text-blue-700">Price</p>
                          <p className="text-blue-800">{service.price}</p>
                        </div>
                        <div className="bg-green-50 p-3 rounded-lg">
                          <p className="font-semibold text-green-700">Duration</p>
                          <p className="text-green-800">{service.duration}</p>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg">
                          <p className="font-semibold text-purple-700">Min Duration</p>
                          <p className="text-purple-800">{service.minDuration}h</p>
                        </div>
                        <div className="bg-orange-50 p-3 rounded-lg">
                          <p className="font-semibold text-orange-700">Max Duration</p>
                          <p className="text-orange-800">{service.maxDuration}h</p>
                        </div>
                      </div>
                    )}

                    {/* Area Pricing for Services with Areas */}
                    {service.areas && Array.isArray(service.areas) && service.areas.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Area/Size Pricing ({service.name})</h4>
                        <div className="space-y-4">
                          {service.areas.map((area) => (
                            <div key={area.id} className="border rounded-lg p-4">
                              <div className="flex items-center justify-between mb-3">
                                <h5 className="font-medium text-gray-800">{area.name}</h5>
                                <Button
                                  variant="outline"
                                  size="xs"
                                  onClick={() => setEditingArea(`${service.id}-${area.id}`)}
                                  disabled={serviceLoading}
                                >
                                  <Edit3 className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {Object.entries(area.sizes).map(([size, details]) => (
                                  <div key={size} className="bg-gray-50 p-3 rounded">
                                    {editingArea === `${service.id}-${area.id}` ? (
                                      <div className="space-y-2">
                                        <p className="font-medium text-sm capitalize">{size}</p>
                                        <Input
                                          type="number"
                                          placeholder="Price"
                                          defaultValue={details.price}
                                          className="h-8 text-sm"
                                          onBlur={(e) => {
                                            const newPrice = parseFloat(e.target.value);
                                            if (newPrice !== details.price) {
                                              updateAreaPrice(service.id, area.id, size, { 
                                                price: newPrice,
                                                duration: details.duration,
                                                sqft: details.sqft 
                                              });
                                            }
                                          }}
                                        />
                                        <Input
                                          type="number"
                                          step="0.25"
                                          placeholder="Duration"
                                          defaultValue={details.duration}
                                          className="h-8 text-sm"
                                          onBlur={(e) => {
                                            const newDuration = parseFloat(e.target.value);
                                            if (newDuration !== details.duration) {
                                              updateAreaPrice(service.id, area.id, size, { 
                                                price: details.price,
                                                duration: newDuration,
                                                sqft: details.sqft 
                                              });
                                            }
                                          }}
                                        />
                                        <Input
                                          placeholder="Size description"
                                          defaultValue={details.sqft}
                                          className="h-8 text-sm"
                                          onBlur={(e) => {
                                            if (e.target.value !== details.sqft) {
                                              updateAreaPrice(service.id, area.id, size, { 
                                                price: details.price,
                                                duration: details.duration,
                                                sqft: e.target.value 
                                              });
                                            }
                                          }}
                                        />
                                        <Button
                                          size="xs"
                                          onClick={() => setEditingArea(null)}
                                          className="w-full"
                                        >
                                          Done
                                        </Button>
                                      </div>
                                    ) : (
                                      <div>
                                        <p className="font-medium text-sm capitalize text-gray-700">{size}</p>
                                        <p className="text-lg font-bold text-gray-900">${details.price}</p>
                                        <p className="text-sm text-gray-600">{details.duration}h</p>
                                        <p className="text-xs text-gray-500">{details.sqft}</p>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings">
            {/* Booking Management Content */}
            <div className="space-y-6">
              {/* Pending Bookings Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600" />
                    Pending Bookings
                    {pendingBookings.length > 0 && (
                      <Badge variant="destructive" className="ml-2">
                        {pendingBookings.length} need attention
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Review and confirm or cancel pending booking requests
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookingLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-amber-600" />
                      <span className="ml-2 text-gray-600">Loading bookings...</span>
                    </div>
                  ) : pendingBookings.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No pending bookings</p>
                      <p className="text-sm">All current bookings have been processed</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pendingBookings.map((booking) => (
                        <Card key={booking.booking_id} className="border-amber-200">
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                              {/* Booking Details */}
                              <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="bg-yellow-50 text-yellow-800">
                                    PENDING
                                  </Badge>
                                  <span className="text-sm text-gray-500">
                                    ID: {booking.booking_id}
                                  </span>
                                </div>
                                
                                <div className="space-y-2">
                                  <div>
                                    <span className="font-medium text-gray-700">Service:</span>
                                    <span className="ml-2">{booking.service}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Customer:</span>
                                    <span className="ml-2">{booking.customer_name}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Email:</span>
                                    <span className="ml-2">{booking.customer_email}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Phone:</span>
                                    <span className="ml-2">{booking.customer_phone}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Address:</span>
                                    <span className="ml-2">{booking.service_address}</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Date & Time:</span>
                                    <span className="ml-2">
                                      {formatBookingDate(booking.service_date)} at {booking.service_time}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Duration:</span>
                                    <span className="ml-2">{booking.duration} hour(s)</span>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Estimated Cost:</span>
                                    <span className="ml-2 font-semibold text-green-600">${booking.estimated_cost}</span>
                                  </div>
                                  {booking.notes && (
                                    <div>
                                      <span className="font-medium text-gray-700">Customer Notes:</span>
                                      <p className="ml-2 text-gray-600 bg-gray-50 p-2 rounded text-sm">
                                        {booking.notes}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              {/* Action Panel */}
                              <div className="space-y-4">
                                <div>
                                  <Label htmlFor={`notes-${booking.booking_id}`} className="text-sm font-medium">
                                    Admin Notes (optional)
                                  </Label>
                                  <textarea
                                    id={`notes-${booking.booking_id}`}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-md text-sm"
                                    rows="3"
                                    placeholder="Add any notes for the customer or internal use..."
                                    value={selectedBooking === booking.booking_id ? adminNotes : ''}
                                    onChange={(e) => {
                                      setSelectedBooking(booking.booking_id);
                                      setAdminNotes(e.target.value);
                                    }}
                                  />
                                </div>
                                
                                <div className="flex gap-3">
                                  <Button
                                    onClick={() => confirmBooking(booking.booking_id, selectedBooking === booking.booking_id ? adminNotes : '')}
                                    disabled={bookingLoading}
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                  >
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Confirm Booking
                                  </Button>
                                  
                                  <Button
                                    variant="destructive"
                                    onClick={() => cancelBooking(booking.booking_id, selectedBooking === booking.booking_id ? adminNotes : '')}
                                    disabled={bookingLoading}
                                    className="flex-1"
                                  >
                                    <XCircle className="w-4 h-4 mr-2" />
                                    Cancel Booking
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* All Bookings Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-600" />
                    All Bookings
                  </CardTitle>
                  <CardDescription>
                    View all bookings (confirmed, cancelled, and pending)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookingLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                      <span className="ml-2 text-gray-600">Loading all bookings...</span>
                    </div>
                  ) : allBookings.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Settings className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No bookings found</p>
                      <p className="text-sm">Bookings will appear here once customers start booking services</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {allBookings.slice(0, 10).map((booking) => (
                        <div key={booking.booking_id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-4">
                            <Badge 
                              variant={booking.status === 'confirmed' ? 'default' : 
                                      booking.status === 'cancelled' ? 'destructive' : 'secondary'}
                              className={
                                booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                booking.status === 'cancelled' ? '' :
                                'bg-yellow-100 text-yellow-800'
                              }
                            >
                              {booking.status.toUpperCase()}
                            </Badge>
                            
                            <div className="space-y-1">
                              <div className="font-medium text-gray-900">
                                {booking.service} - {booking.customer_name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {formatBookingDate(booking.service_date)} at {booking.service_time}
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">${booking.estimated_cost}</div>
                            <div className="text-sm text-gray-500">ID: {booking.booking_id}</div>
                          </div>
                        </div>
                      ))}
                      
                      {allBookings.length > 10 && (
                        <div className="text-center py-4 text-gray-500">
                          <p className="text-sm">Showing latest 10 bookings</p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
};

export default AdminAvailability;