import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Sparkles, Scissors, Package, Mail, Phone, Users, Heart, Star } from 'lucide-react';
import SEO from '../components/SEO';

export default function Home() {
  const navigate = useNavigate();

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "HomeBuddy Services",
    "url": "https://myhomebuddy.ca",
    "logo": "https://myhomebuddy.ca/homebuddy-logo.png",
    "image": "https://myhomebuddy.ca/homebuddy_og_1200x630.jpg",
    "description": "Professional home services in Vancouver BC including house cleaning, lawn care, and moving services",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vancouver",
      "addressRegion": "BC",
      "addressCountry": "CA"
    },
    "priceRange": "$20-$200"
  };

  const services = [
    {
      id: 1,
      name: 'House Cleaning',
      icon: <Sparkles className="w-12 h-12 text-amber-600" />,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
      description: 'Professional cleaning for a spotless home'
    },
    {
      id: 2,
      name: 'Lawn Mowing',
      icon: <Scissors className="w-12 h-12 text-amber-600" />,
      image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop',
      description: 'Keep your lawn beautiful and well-maintained'
    },
    {
      id: 3,
      name: 'Packing & Moving',
      icon: <Package className="w-12 h-12 text-amber-600" />,
      image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800&h=600&fit=crop',
      description: 'Stress-free moving and packing services'
    }
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Cleaning Specialist',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop',
      services: ['House Cleaning']
    },
    {
      name: 'Mike Chen',
      role: 'Moving Specialist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
      services: ['Packing', 'Moving']
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="HomeBuddy Services - Professional Home Services in Vancouver & Surrey BC"
        description="Professional home services in Vancouver and Surrey BC. House cleaning from $20, lawn care, moving assistance. Book online with trusted local professionals."
        keywords="homebuddy, homebuddy vancouver, homebuddy surrey, home buddy, home services vancouver, home services surrey, house cleaning vancouver, house cleaning surrey, cleaning services vancouver, cleaning services surrey, lawn care vancouver, lawn care surrey, moving services vancouver, moving services surrey"
        url="https://myhomebuddy.ca"
        image="https://myhomebuddy.ca/homebuddy_og_1200x630.jpg"
        structuredData={homeStructuredData}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Your Trusted Partner for Home Services
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                With over 5 years of experience, we provide reliable cleaning, lawn care, and moving services in Vancouver, BC. Your home's buddy for every chore.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/booking')}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg"
                >
                  Book a Service
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate('/services')}
                  className="border-2 border-gray-900 text-gray-900 hover:bg-gray-100 px-8 py-6 text-lg"
                >
                  View Services
                </Button>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <img 
                  src="https://myhomebuddy.ca/homebuddy-logo.png"
                  alt="HomeBuddy Services - Professional lawn mowing and home services"
                  className="rounded-2xl shadow-2xl w-full max-w-md"
                />
                <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-gray-900 px-6 py-4 rounded-xl shadow-lg">
                  <p className="font-bold text-lg">500+ Happy Customers</p>
                  <div className="flex space-x-1 mt-1">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} size={16} className="fill-gray-900 text-gray-900" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Your home's buddy for every chore.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                onClick={() => navigate('/booking')}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Get Started Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-100 to-amber-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Contact us today and let us take care of your home service needs. Professional, reliable, and affordable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => navigate('/booking')}
              className="bg-gray-900 hover:bg-gray-800 text-white px-12 py-6 text-lg"
            >
              Book Now
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => navigate('/services')}
              className="border-2 border-gray-900 text-gray-900 hover:bg-gray-100 px-12 py-6 text-lg"
            >
              See Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet the Team</h2>
            <p className="text-xl text-gray-600">Our dedicated professionals ready to serve you</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-80">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-lg text-amber-600 font-medium mb-3">{member.role}</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {member.services.map((service, idx) => (
                      <span key={idx} className="px-3 py-1 bg-yellow-100 text-gray-800 rounded-full text-sm">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose HomeBuddy?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Experienced Team</h3>
              <p className="text-gray-600">Over 5 years of professional home service experience</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">High Experience</h3>
              <p className="text-gray-600">Skilled professionals with years of expertise</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Service</h3>
              <p className="text-gray-600">Reliable and professional service you can count on</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}