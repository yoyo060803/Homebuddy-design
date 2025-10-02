import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Home, Users, MapPin, Mail, Award, Clock, Shield, Heart } from 'lucide-react';
import SEO from '../components/SEO';

const About = () => {
  const aboutStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "HomeBuddy Services",
    "description": "HomeBuddy is a Canadian platform connecting homeowners with trusted local professionals for home services including cleaning, handyman tasks, lawn care, and moving assistance.",
    "url": "https://myhomebuddy.ca",
    "logo": "https://myhomebuddy.ca/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-604-XXX-XXXX",
      "contactType": "customer service",
      "email": "support@myhomebuddy.ca",
      "areaServed": "CA",
      "availableLanguage": "English"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vancouver",
      "addressRegion": "BC",
      "addressCountry": "CA"
    },
    "foundingLocation": "Vancouver, BC",
    "knowsAbout": ["Home Cleaning", "Lawn Care", "Moving Services", "Handyman Services", "Snow Removal"],
    "slogan": "Your Home's Buddy"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 py-12 px-4">
      <SEO 
        title="About HomeBuddy Services - Trusted Home Services Platform Vancouver BC"
        description="Learn about HomeBuddy Services, Vancouver BC's trusted home services platform. Connecting homeowners with vetted professionals for cleaning, lawn care, moving, and handyman services since our founding."
        keywords="about homebuddy services, homebuddy vancouver, home buddy company, homebuddy team, about home buddy services, Vancouver home services company, trusted local professionals BC, home service platform Vancouver, Canadian home services"
        url="https://myhomebuddy.ca/about"
        structuredData={aboutStructuredData}
      />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-amber-100">
              <img 
                src="https://customer-assets.emergentagent.com/job_cleancut-1/artifacts/84hzv07p_Screenshot%202025-09-22%20at%203.04.16%E2%80%AFPM%20copy.png" 
                alt="HomeBuddy Services" 
                className="w-16 h-16 object-cover rounded-full"
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">About HomeBuddy</h1>
              <p className="text-xl text-amber-600 font-medium">Your Home's Buddy</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            Trusted help, right when you need it.
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Home className="h-6 w-6" />
                Who We Are
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed text-lg">
                HomeBuddy is a Canadian platform that makes it easy to book reliable help for everyday home needs—cleaning, handyman tasks, lawn care, moving help, and seasonal services like snow removal. One place. Clear pricing. Friendly pros.
              </p>
            </CardContent>
          </Card>

          {/* Mission */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Award className="h-6 w-6" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed text-lg">
                To take the stress out of home care by connecting Canadians with trusted local professionals—quickly, transparently, and safely.
              </p>
            </CardContent>
          </Card>

          {/* What We Do */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Users className="h-6 w-6" />
                What We Do
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">✓</Badge>
                    <div>
                      <h4 className="font-semibold text-gray-900">Simple booking</h4>
                      <p className="text-gray-600">Pick a service, choose a time, and you're set.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">✓</Badge>
                    <div>
                      <h4 className="font-semibold text-gray-900">Vetted pros</h4>
                      <p className="text-gray-600">We work with experienced, well-reviewed providers.</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300">✓</Badge>
                    <div>
                      <h4 className="font-semibold text-gray-900">Upfront pricing</h4>
                      <p className="text-gray-600">No surprises—what you book is what you pay.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">✓</Badge>
                    <div>
                      <h4 className="font-semibold text-gray-900">Local focus</h4>
                      <p className="text-gray-600">Built in Vancouver, serving BC communities first.</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Clock className="h-6 w-6" />
                How It Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 text-amber-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Tell us what you need</h4>
                    <p className="text-gray-600">Choose from cleaning, handyman, lawn care, moving, and more.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 text-amber-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Pick a time</h4>
                    <p className="text-gray-600">We'll confirm availability and match you with a trusted provider.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 text-amber-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Get it done</h4>
                    <p className="text-gray-600">Your pro arrives on time and completes the job with care.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 text-amber-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Pay easily</h4>
                    <p className="text-gray-600">For now, payment is taken in cash after the booked time. Need extra time? Book the add-on through the website—if available, we'll extend the visit.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Why Choose HomeBuddy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Shield className="h-6 w-6" />
                Why People Choose HomeBuddy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Trust & Safety</h4>
                    <p className="text-gray-600">Reviews, accountability, and clear communication.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Convenience</h4>
                    <p className="text-gray-600">Everything in one place—no back-and-forth texts.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Quality</h4>
                    <p className="text-gray-600">We partner with pros who take pride in their work.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Community</h4>
                    <p className="text-gray-600">We support local providers and fair, transparent work.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Our Values */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <Heart className="h-6 w-6" />
                Our Values
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Reliability</h4>
                    <p className="text-gray-600">We show up and follow through.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Respect</h4>
                    <p className="text-gray-600">For your time, your home, and your budget.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Transparency</h4>
                    <p className="text-gray-600">Clear policies, simple pricing, honest service.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Care</h4>
                    <p className="text-gray-600">We treat your home like it's our own.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Service Areas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-700">
                <MapPin className="h-6 w-6" />
                Service Areas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-4">
                We're based in Vancouver, BC, and are expanding across British Columbia. Don't see your area yet? Send us a note—we're growing with you.
              </p>
              <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                Currently Serving: Vancouver, BC
              </Badge>
            </CardContent>
          </Card>

          {/* Join Us & Contact */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700">
                  <Users className="h-6 w-6" />
                  Join Our Team
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Are you a great cleaner, handyman, mover, or lawn care pro? We'd love to partner with you.
                </p>
                <p className="text-gray-600 mb-2">Email us with your resume and experience at:</p>
                <a 
                  href="mailto:careers@myhomebuddy.ca" 
                  className="text-amber-600 hover:text-amber-700 font-medium underline"
                >
                  careers@myhomebuddy.ca
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700">
                  <Mail className="h-6 w-6" />
                  Get in Touch
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Questions, feedback, or partnership ideas?
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-amber-600" />
                    <a 
                      href="mailto:support@myhomebuddy.ca" 
                      className="text-amber-600 hover:text-amber-700 font-medium underline"
                    >
                      support@myhomebuddy.ca
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-amber-600" />
                    <span className="text-gray-600">Vancouver, BC</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;