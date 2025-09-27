import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { Badge } from '../components/ui/badge';
import { Calculator, FileText, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { mockData } from '../data/mock';

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    services: [],
    propertyType: '',
    propertySize: '',
    frequency: '',
    urgency: '',
    budget: '',
    message: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleServiceToggle = (serviceName, checked) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        services: [...prev.services, serviceName]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        services: prev.services.filter(s => s !== serviceName)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || formData.services.length === 0) {
      toast.error("Please fill in all required fields and select at least one service");
      return;
    }

    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      
      const response = await fetch(`${BACKEND_URL}/api/quote-request.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message || "Quote request submitted! We'll get back to you within 24 hours with a detailed estimate.");
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          services: [],
          propertyType: '',
          propertySize: '',
          frequency: '',
          urgency: '',
          budget: '',
          message: ''
        });
      } else {
        toast.error(result.error || "Failed to submit quote request. Please try again.");
      }
      
    } catch (error) {
      console.error('Quote request error:', error);
      toast.error("Failed to submit quote request. Please try again or contact us directly at (672) 667-5355.");
    }
  };

  const getEstimatedPrice = () => {
    if (formData.services.length === 0) return null;
    
    const baseRates = {
      'House Cleaning': 80,
      'Lawn Mowing': 45,
      'Packing & Moving': 120
    };
    
    const sizeMultiplier = {
      'small': 1,
      'medium': 1.5,
      'large': 2,
      'xl': 2.5
    };
    
    const frequencyDiscount = {
      'one-time': 1,
      'weekly': 0.9,
      'bi-weekly': 0.95,
      'monthly': 0.98
    };
    
    let total = 0;
    formData.services.forEach(service => {
      total += baseRates[service] || 0;
    });
    
    if (formData.propertySize && sizeMultiplier[formData.propertySize]) {
      total *= sizeMultiplier[formData.propertySize];
    }
    
    if (formData.frequency && frequencyDiscount[formData.frequency]) {
      total *= frequencyDiscount[formData.frequency];
    }
    
    return Math.round(total);
  };

  const estimatedPrice = getEstimatedPrice();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get Your Free Quote
            </h1>
            <p className="text-xl text-gray-600">
              Tell us about your needs and we'll provide a detailed estimate
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Quote Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Quote Request Form</span>
                  </CardTitle>
                  <CardDescription>Fill out the details below for an accurate estimate</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="Enter your full name"
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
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
                          <Label htmlFor="phone">Phone Number *</Label>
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
                          <Label htmlFor="address">Service Address</Label>
                          <Input
                            id="address"
                            value={formData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            placeholder="Enter service address"
                            className="h-12"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Services Needed *</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        {mockData.services.map((service) => (
                          <div key={service.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={service.name}
                              checked={formData.services.includes(service.name)}
                              onCheckedChange={(checked) => handleServiceToggle(service.name, checked)}
                            />
                            <Label htmlFor={service.name} className="text-sm font-medium cursor-pointer">
                              {service.name}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Property Details</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="propertyType">Property Type</Label>
                          <Select value={formData.propertyType} onValueChange={(value) => handleInputChange('propertyType', value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Select property type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="apartment">Apartment</SelectItem>
                              <SelectItem value="house">House</SelectItem>
                              <SelectItem value="condo">Condo</SelectItem>
                              <SelectItem value="townhouse">Townhouse</SelectItem>
                              <SelectItem value="office">Office</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="propertySize">Property Size</Label>
                          <Select value={formData.propertySize} onValueChange={(value) => handleInputChange('propertySize', value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="small">Small (&lt; 1,000 sq ft)</SelectItem>
                              <SelectItem value="medium">Medium (1,000-2,000 sq ft)</SelectItem>
                              <SelectItem value="large">Large (2,000-3,500 sq ft)</SelectItem>
                              <SelectItem value="xl">Extra Large (&gt; 3,500 sq ft)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Service Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Service Preferences</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="frequency">Service Frequency</Label>
                          <Select value={formData.frequency} onValueChange={(value) => handleInputChange('frequency', value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="How often?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="one-time">One-time service</SelectItem>
                              <SelectItem value="weekly">Weekly</SelectItem>
                              <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                              <SelectItem value="monthly">Monthly</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="urgency">Timeline</Label>
                          <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="When do you need this?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asap">ASAP (within 24 hours)</SelectItem>
                              <SelectItem value="week">Within a week</SelectItem>
                              <SelectItem value="month">Within a month</SelectItem>
                              <SelectItem value="flexible">I'm flexible</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Range (Optional)</Label>
                      <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-100">Under $100</SelectItem>
                          <SelectItem value="100-250">$100 - $250</SelectItem>
                          <SelectItem value="250-500">$250 - $500</SelectItem>
                          <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                          <SelectItem value="over-1000">Over $1,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Additional Details */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Tell us more about your specific needs, any special requirements, or questions you have..."
                        rows={4}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-lg font-semibold"
                    >
                      Submit Quote Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quote Summary */}
            <div className="space-y-6">
              {/* Estimate */}
              {estimatedPrice && (
                <Card className="shadow-lg border-0 bg-emerald-50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-emerald-800">
                      <Calculator className="w-5 h-5" />
                      <span>Estimated Cost</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-emerald-600">${estimatedPrice}</div>
                      <p className="text-emerald-700 text-sm">
                        Based on selected services and property details
                      </p>
                      <Badge className="bg-emerald-100 text-emerald-800">
                        Preliminary Estimate
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quote Process */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Quote Process</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Submit Request</p>
                      <p className="text-sm text-gray-600">Fill out the form with your details</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Review & Contact</p>
                      <p className="text-sm text-gray-600">We'll review and contact you within 24 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Detailed Quote</p>
                      <p className="text-sm text-gray-600">Receive a comprehensive written estimate</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Schedule Service</p>
                      <p className="text-sm text-gray-600">Book your service at your convenience</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Guarantees */}
              <Card className="shadow-lg border-0 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-800">Our Guarantees</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700">Free quotes with no obligation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700">Transparent, upfront pricing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700">No hidden fees or charges</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700">100% satisfaction guarantee</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}