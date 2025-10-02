import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CheckCircle, Sparkles, Scissors, Package, Clock, Users, Shield } from 'lucide-react';
import { mockData } from '../data/mock';
import SEO from '../components/SEO';

export default function Services() {
  const navigate = useNavigate();

  const servicesStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Home Services",
    "description": "Professional home services offered by HomeBuddy Services",
    "itemListElement": [
      {
        "@type": "Service",
        "name": "House Cleaning Service",
        "description": "Professional residential cleaning services with pricing based on home size and rooms",
        "image": "https://images.unsplash.com/photo-1647381518264-97ff1835026f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxob21lJTIwY2xlYW5pbmd8ZW58MHx8fHwxNzU5NDQ4ODA0fDA&ixlib=rb-4.1.0&q=85",
        "provider": {
          "@type": "LocalBusiness",
          "name": "HomeBuddy Services"
        },
        "areaServed": "Vancouver, BC",
        "offers": {
          "@type": "Offer",
          "price": "20",
          "priceCurrency": "CAD",
          "description": "Starting price for bedroom cleaning"
        }
      },
      {
        "@type": "Service",
        "name": "Lawn Care Service",
        "description": "Professional lawn maintenance and landscaping services",
        "image": "https://images.unsplash.com/photo-1689728318937-17d24bc0a65c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxsYXduJTIwY2FyZXxlbnwwfHx8fDE3NTk0NDg4MDl8MA&ixlib=rb-4.1.0&q=85",
        "provider": {
          "@type": "LocalBusiness",
          "name": "HomeBuddy Services"
        },
        "areaServed": "Vancouver, BC",
        "offers": {
          "@type": "Offer",
          "price": "40",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Service",
        "name": "Moving & Packing Service",
        "description": "Professional moving assistance and packing services",
        "provider": {
          "@type": "LocalBusiness",
          "name": "HomeBuddy Services"
        },
        "areaServed": "Vancouver, BC",
        "offers": {
          "@type": "Offer",
          "price": "60",
          "priceCurrency": "CAD"
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Professional Home Services Vancouver BC - Cleaning, Lawn Care, Moving | HomeBuddy"
        description="Comprehensive home services in Vancouver BC. House cleaning from $20, professional lawn care from $40, moving assistance from $60. Trained professionals, same-day booking available."
        keywords="homebuddy services vancouver, home buddy services BC, homebuddy cleaning, homebuddy lawn care, homebuddy moving, home services Vancouver BC, house cleaning services Vancouver, lawn care services Vancouver, moving services Vancouver, handyman Vancouver BC, professional home maintenance, residential cleaning Vancouver"
        url="https://myhomebuddy.ca/services"
        structuredData={servicesStructuredData}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Professional Home Services
            </h1>
            <p className="text-xl lg:text-2xl text-emerald-100 mb-8">
              Comprehensive solutions for all your household needs. Quality service you can depend on.
            </p>
            <Button 
              size="lg"
              onClick={() => navigate('/booking')}
              className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Book Service Now
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Images Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1647381518264-97ff1835026f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxob21lJTIwY2xlYW5pbmd8ZW58MHx8fHwxNzU5NDQ4ODA0fDA&ixlib=rb-4.1.0&q=85"
                alt="Professional house cleaning service by HomeBuddy in Vancouver BC"
                className="w-full h-48 object-cover"
                width="400"
                height="192"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1689728318937-17d24bc0a65c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxsYXduJTIwY2FyZXxlbnwwfHx8fDE3NTk0NDg4MDl8MA&ixlib=rb-4.1.0&q=85"
                alt="Professional lawn care and mowing service by HomeBuddy in Vancouver BC"
                className="w-full h-48 object-cover"
                width="400"
                height="192"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.pexels.com/photos/48889/cleaning-washing-cleanup-the-ilo-48889.jpeg"
                alt="Professional home services equipment and tools by HomeBuddy Services"
                className="w-full h-48 object-cover"
                width="400"
                height="192"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Service Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From routine maintenance to specialized services, we've got all your home service needs covered.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {mockData.services.map((service) => (
              <Card key={service.id} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg bg-white">
                <CardHeader className="text-center pb-6">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 transition-all duration-300">
                    {service.id === 1 ? <Sparkles className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" /> : 
                     service.id === 2 ? <Scissors className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" /> : 
                     <Package className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" />}
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.name}</CardTitle>
                  <div className="flex justify-center items-center space-x-4 mb-4">
                    <Badge className="bg-emerald-100 text-emerald-800 text-sm px-3 py-1">
                      {service.price}
                    </Badge>
                    <Badge variant="outline" className="text-sm px-3 py-1">
                      {service.duration}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <CardDescription className="text-center text-gray-600 text-lg leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 text-lg">What's Included:</h4>
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-6 space-y-3">
                    <Button 
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-lg"
                      onClick={() => navigate('/booking')}
                    >
                      Book This Service
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50 py-3"
                      onClick={() => navigate('/quote')}
                    >
                      Get Custom Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Our Services Stand Out
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We go above and beyond to ensure every service meets our high standards of quality and professionalism.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">100% Guaranteed</h3>
              <p className="text-gray-600 leading-relaxed">
                We stand behind our work with a satisfaction guarantee. If you're not happy, we'll make it right.
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Trained Professionals</h3>
              <p className="text-gray-600 leading-relaxed">
                All our service professionals undergo thorough background checks and extensive training programs.
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Flexible Scheduling</h3>
              <p className="text-gray-600 leading-relaxed">
                Book services at your convenience with our flexible scheduling options and same-day availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Getting professional home services has never been easier.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Choose Service", desc: "Select the service you need from our comprehensive list" },
              { step: "2", title: "Schedule", desc: "Pick a convenient date and time that works for you" },
              { step: "3", title: "Professional Arrives", desc: "Our trained professional arrives on time, ready to work" },
              { step: "4", title: "Job Complete", desc: "Service completed to your satisfaction with quality guarantee" }
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-emerald-100">
              Join thousands of satisfied customers who trust HomeBuddy Services for their home service needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => navigate('/booking')}
                className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                Book Service Now
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate('/quote')}
                className="border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 text-lg font-semibold"
              >
                Get Free Quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}