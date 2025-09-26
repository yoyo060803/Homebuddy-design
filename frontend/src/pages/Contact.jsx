import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { mockData } from '../data/mock';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState(mockData.chatMessages);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      
      const response = await fetch(`${BACKEND_URL}/api/contact-form.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message || "Message sent successfully! We'll get back to you within 24 hours.");
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        toast.error(result.error || "Failed to send message. Please try again.");
      }
      
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error("Failed to send message. Please try again or contact us directly at (672) 667-5355.");
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: chatMessage,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setChatMessages(prev => [...prev, newMessage]);
    setChatMessage('');

    // Mock support response
    setTimeout(() => {
      const supportResponse = {
        id: Date.now() + 1,
        text: "Thanks for your message! Our team will assist you shortly. For urgent matters, please call us at (672) 667-5355.",
        sender: 'support',
        timestamp: new Date().toISOString()
      };
      setChatMessages(prev => [...prev, supportResponse]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600">
              We're here to help with all your home service needs
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <CardDescription>Fill out the form below and we'll get back to you as soon as possible</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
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
                        <Label htmlFor="phone">Phone Number</Label>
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
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          placeholder="What can we help you with?"
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Tell us about your service needs..."
                        rows={5}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-lg font-semibold"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Details */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Get in touch with us directly</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">(672) 667-5355</p>
                      <p className="text-sm text-gray-500">Mon-Fri 8AM-8PM</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">support@myhomebuddy.ca</p>
                      <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600">Vancouver, BC</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Business Hours</h3>
                      <p className="text-gray-600">
                        Mon-Fri: 8AM-8PM<br />
                        Sat-Sun: 9AM-6PM
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="shadow-lg border-0 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-800">Emergency Services</CardTitle>
                  <CardDescription className="text-red-600">24/7 urgent service line</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-red-600">(555) URGENT-1</div>
                    <p className="text-sm text-red-700">Available 24/7 for emergency repairs</p>
                  </div>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Service Areas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Badge variant="secondary">Downtown</Badge>
                    <Badge variant="secondary">Suburbs</Badge>
                    <Badge variant="secondary">North District</Badge>
                    <Badge variant="secondary">South District</Badge>
                    <Badge variant="secondary">East Side</Badge>
                    <Badge variant="secondary">West End</Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    Don't see your area? Contact us to check availability.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16">
            <Card className="shadow-lg border-0">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">How do I book a service?</h3>
                      <p className="text-gray-600 text-sm">You can book online through our booking page, call us directly, or request a quote for custom services.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Are you insured and bonded?</h3>
                      <p className="text-gray-600 text-sm">Yes, we are fully licensed, insured, and bonded for your protection and peace of mind.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
                      <p className="text-gray-600 text-sm">We accept cash, check, and all major credit cards. Payment is due upon completion of service.</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Do you offer same-day service?</h3>
                      <p className="text-gray-600 text-sm">Yes, we offer same-day service based on availability. Contact us early for best availability.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">What if I'm not satisfied?</h3>
                      <p className="text-gray-600 text-sm">We guarantee our work. If you're not satisfied, we'll return to make it right at no additional cost.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Do I need to be home during service?</h3>
                      <p className="text-gray-600 text-sm">It depends on the service. We can discuss arrangements that work best for your schedule and security.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Live Chat Widget */}
      <div className="fixed bottom-4 right-4 z-50">
        {chatOpen ? (
          <Card className="w-80 h-96 shadow-2xl border-0">
            <CardHeader className="bg-emerald-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Live Support</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setChatOpen(false)}
                  className="text-white hover:bg-emerald-700 p-1 h-6 w-6"
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex flex-col h-full">
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs p-2 rounded-lg text-sm ${
                      msg.sender === 'user' 
                        ? 'bg-emerald-600 text-white' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleChatSubmit} className="p-4 border-t">
                <div className="flex space-x-2">
                  <Input
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                  />
                  <Button type="submit" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                    <Send size={16} />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Button
            onClick={() => setChatOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full w-14 h-14 shadow-lg"
          >
            <MessageCircle size={24} />
          </Button>
        )}
      </div>
    </div>
  );
}