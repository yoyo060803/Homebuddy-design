import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Star, CheckCircle, Users, Clock, Shield, ArrowRight, Sparkles, Scissors, Package } from 'lucide-react';
import { ScrollAnimation, StaggeredAnimation } from '../components/ScrollAnimation';
import { mockData } from '../data/mock';
import SEO from '../components/SEO';

export default function Home() {
  const navigate = useNavigate();

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "HomeBuddy Services",
    "alternateName": ["Home Buddy Services", "Homebuddy", "Home Buddy Vancouver", "HomeBuddy BC"],
    "description": "HomeBuddy Services - Professional home services including house cleaning, lawn care, moving assistance, and handyman services in Vancouver BC",
    "url": "https://myhomebuddy.ca",
    "telephone": "+1-604-XXX-XXXX",
    "email": "support@myhomebuddy.ca",
    "image": "https://images.unsplash.com/photo-1686178827149-6d55c72d81df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxob21lJTIwY2xlYW5pbmd8ZW58MHx8fHwxNzU5NDQ4ODA0fDA&ixlib=rb-4.1.0&q=85",
    "logo": "https://myhomebuddy.ca/homebuddy-logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vancouver",
      "addressRegion": "BC",
      "addressCountry": "CA"
    },
    "areaServed": "Vancouver, British Columbia, Canada",
    "serviceType": ["House Cleaning", "Lawn Care", "Moving Services", "Handyman Services"],
    "priceRange": "$20-$200",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Home Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "House Cleaning Service",
            "description": "Professional house cleaning with pricing based on room count and home size"
          },
          "price": "20",
          "priceCurrency": "CAD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Lawn Care Service",
            "description": "Professional lawn maintenance and care services"
          },
          "price": "40",
          "priceCurrency": "CAD"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="HomeBuddy Services - Professional Home Cleaning, Lawn Care & Moving Services Vancouver BC"
        description="Professional home services in Vancouver BC. House cleaning from $20, lawn care, moving assistance, handyman services. Book online with trusted local professionals. Same-day availability."
        keywords="homebuddy, homebuddy services, home buddy vancouver, home buddy services, home buddy BC, homebuddy cleaning, homebuddy lawn care, home services Vancouver, house cleaning Vancouver BC, lawn care Vancouver, moving services Vancouver, handyman services British Columbia, professional home cleaning, residential services Vancouver, trusted home services BC"
        url="https://myhomebuddy.ca"
        structuredData={homeStructuredData}
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 py-20 lg:py-32">
        {/* Hero Image */}
        <div className="absolute inset-0 overflow-hidden">
          <picture>
            <source 
              srcSet="https://customer-assets.emergentagent.com/job_seo-makeover/artifacts/kq101ftk_homebuddy_hero_1600x900.webp 1600w, https://customer-assets.emergentagent.com/job_seo-makeover/artifacts/wrnbxtj9_homebuddy_fallback_800x450.webp 800w"
              sizes="100vw"
              type="image/webp"
            />
            <img 
              src="https://customer-assets.emergentagent.com/job_seo-makeover/artifacts/y7c8k4xx_homebuddy_hero_1600x900.jpg"
              alt="HomeBuddy pro cleaning a floor machine style"
              width="1600"
              height="900"
              className="w-full h-full object-cover opacity-20"
              loading="eager"
            />
          </picture>
          <noscript>
            <img 
              src="https://customer-assets.emergentagent.com/job_seo-makeover/artifacts/y7c8k4xx_homebuddy_hero_1600x900.jpg"
              alt="HomeBuddy pro cleaning a floor machine style"
              width="1600"
              height="900"
              className="w-full h-full object-cover opacity-20"
            />
          </noscript>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-200/20 to-amber-200/20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animationType="fadeInLeft" duration={800}>
              <div className="space-y-8">
                <div className="space-y-4">
                  <ScrollAnimation animationType="scaleIn" delay={200}>
                    <Badge className="bg-amber-200 text-amber-900 hover:bg-amber-200 border-amber-300">
                      🏆 #1 Rated Home Services
                    </Badge>
                  </ScrollAnimation>
                  <ScrollAnimation animationType="fadeInUp" delay={400}>
                    <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                      Professional Home Services 
                      <span className="text-amber-700"> You Can Trust</span>
                    </h1>
                  </ScrollAnimation>
                  <ScrollAnimation animationType="fadeInUp" delay={600}>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      From spotless cleaning to perfect lawns and seamless moves. 
                      We handle your home services so you can focus on what matters most.
                    </p>
                  </ScrollAnimation>
                </div>
                
                <ScrollAnimation animationType="fadeInUp" delay={800}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      size="lg" 
                      onClick={() => navigate('/booking')}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg hover:scale-105 transition-transform duration-200 shadow-lg"
                    >
                      Book Service Now
                      <ArrowRight size={20} className="ml-2" />
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      onClick={() => navigate('/quote')}
                      className="border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-4 text-lg hover:scale-105 transition-transform duration-200"
                    >
                      Get Free Quote
                    </Button>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animationType="fadeInUp" delay={1000}>
                  <div className="flex items-center space-x-8 pt-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex -space-x-1">
                        {[1,2,3,4].map((i) => (
                          <div key={i} className="w-8 h-8 rounded-full bg-amber-200 border-2 border-white flex items-center justify-center">
                            <span className="text-xs font-medium text-amber-800">👤</span>
                          </div>
                        ))}
                      </div>
                      <span className="text-sm text-gray-700">500+ Happy Customers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="flex space-x-1">
                        {[1,2,3,4,5].map((i) => (
                          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-700">4.9/5 Rating</span>
                    </div>
                  </div>
                </ScrollAnimation>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animationType="fadeInRight" delay={300}>
              <div className="relative">
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-amber-200 hover:shadow-3xl transition-shadow duration-300">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Service Request</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      {mockData.services.slice(0, 3).map((service, index) => (
                        <ScrollAnimation key={service.id} animationType="scaleIn" delay={600 + (index * 100)}>
                          <button
                            onClick={() => navigate('/booking')}
                            className="p-4 border border-amber-200 rounded-lg hover:border-amber-400 hover:bg-amber-50 transition-all group transform hover:scale-105"
                          >
                            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                              {service.id === 1 ? <Sparkles className="w-6 h-6 text-amber-600" /> : 
                               service.id === 2 ? <Scissors className="w-6 h-6 text-amber-600" /> : 
                               <Package className="w-6 h-6 text-amber-600" />}
                            </div>
                            <p className="text-sm font-medium text-gray-700">{service.name}</p>
                          </button>
                        </ScrollAnimation>
                      ))}
                    </div>
                    <ScrollAnimation animationType="fadeInUp" delay={1000}>
                      <Button 
                        className="w-full bg-amber-600 hover:bg-amber-700 hover:scale-105 transition-transform duration-200"
                        onClick={() => navigate('/booking')}
                      >
                        Get Started
                      </Button>
                    </ScrollAnimation>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-y border-amber-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">500+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">1000+</div>
              <p className="text-gray-600">Services Completed</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">4.9★</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">24/7</div>
              <p className="text-gray-600">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animationType="fadeInUp" className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Professional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive home services delivered by trained professionals with attention to detail you can trust.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8">
            {mockData.services.map((service, index) => (
              <ScrollAnimation 
                key={service.id} 
                animationType="fadeInUp" 
                delay={index * 200}
                className="h-full"
              >
                <Card className="group hover:shadow-xl transition-all duration-500 border-0 shadow-lg h-full hover:-translate-y-2 transform bg-white/80 backdrop-blur-sm">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600 transition-all duration-300 group-hover:scale-110">
                      {service.id === 1 ? <Sparkles className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" /> : 
                       service.id === 2 ? <Scissors className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" /> : 
                       <Package className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" />}
                    </div>
                    <CardTitle className="text-xl group-hover:text-amber-700 transition-colors duration-300">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 flex-1 flex flex-col">
                    <CardDescription className="text-center text-gray-600 flex-1">
                      {service.description}
                    </CardDescription>
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{transitionDelay: `${featureIndex * 100}ms`}}>
                          <CheckCircle size={16} className="text-amber-600 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 mt-auto">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-amber-600 group-hover:scale-110 transition-transform duration-300">{service.price}</span>
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800">{service.duration}</Badge>
                      </div>
                      {service.areas && (
                        <div className="text-xs text-gray-600 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Areas available: {service.areas?.map(area => area.name).join(', ')}
                        </div>
                      )}
                      <Button 
                        className="w-full bg-amber-600 hover:bg-amber-700 transform hover:scale-105 transition-transform duration-200 shadow-md"
                        onClick={() => navigate('/booking')}
                      >
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose HomeBuddy Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to delivering exceptional service that exceeds your expectations every time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Quality Guaranteed</h3>
              <p className="text-gray-600">
                100% satisfaction guarantee with quality workmanship and attention to detail in every service.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Trained Professionals</h3>
              <p className="text-gray-600">
                Background-checked, trained, and experienced service professionals you can trust.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">On-Time Service</h3>
              <p className="text-gray-600">
                Punctual service delivery with real-time updates and flexible scheduling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mockData.reviews.slice(0, 3).map((review) => (
              <Card key={review.id} className="bg-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-emerald-700 font-medium">{review.customer.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{review.customer}</p>
                      <p className="text-sm text-gray-600">{review.service}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              variant="outline" 
              onClick={() => navigate('/reviews')}
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
            >
              View All Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">
              Ready to Experience Professional Home Services?
            </h2>
            <p className="text-xl text-gray-100 drop-shadow">
              Book your service today and discover why thousands of homeowners trust HomeBuddy Services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => navigate('/booking')}
                className="bg-amber-500 text-white hover:bg-amber-600 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Book Service Now
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate('/contact')}
                className="border-2 border-amber-500 text-amber-500 bg-white hover:bg-amber-500 hover:text-white px-8 py-4 text-lg font-semibold"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}