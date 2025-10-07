import React from 'react';
import { Mail, Users, Heart, Star } from 'lucide-react';
import SEO from '../components/SEO';

const Careers = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Careers - Join HomeBuddy Services Team | Vancouver BC"
        description="Join the HomeBuddy Services team. We're looking for passionate professionals in house cleaning, lawn care, and home services. Apply now!"
        keywords="homebuddy careers, home services jobs Vancouver, house cleaning jobs, lawn care jobs, handyman jobs BC"
        url="https://myhomebuddy.ca/careers"
        image="https://myhomebuddy.ca/homebuddy_og_1200x630.jpg"
      />
      {/* Header Section */}
      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              Join Our Team
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-800">
              Be part of HomeBuddy Services - Your Home's Buddy
            </p>
            <p className="text-lg text-gray-800">
              We're always looking for passionate, reliable professionals to join our growing team
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Why Join Us Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Why Work with HomeBuddy Services?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Great Team</h3>
                <p className="text-gray-600">
                  Join a supportive team of professionals who care about quality service and customer satisfaction.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Flexible Work</h3>
                <p className="text-gray-600">
                  Enjoy flexible scheduling and the satisfaction of helping Vancouver families with their home needs.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Growth Opportunities</h3>
                <p className="text-gray-600">
                  Grow your skills and advance your career in the home services industry with training and support.
                </p>
              </div>
            </div>
          </div>

          {/* Current Openings */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Current Opportunities
            </h2>
            
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">House Cleaning Professionals</h3>
                <p className="text-gray-600 mb-4">
                  Experienced cleaners to provide top-quality residential cleaning services across Vancouver.
                </p>
                <ul className="text-gray-600 space-y-1">
                  <li>• Reliable transportation required</li>
                  <li>• Previous cleaning experience preferred</li>
                  <li>• Flexible schedule options available</li>
                </ul>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Lawn Care Specialists</h3>
                <p className="text-gray-600 mb-4">
                  Skilled lawn maintenance professionals for residential lawn mowing and yard care services.
                </p>
                <ul className="text-gray-600 space-y-1">
                  <li>• Experience with lawn equipment</li>
                  <li>• Physical fitness required</li>
                  <li>• Attention to detail important</li>
                </ul>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Moving & Packing Assistants</h3>
                <p className="text-gray-600 mb-4">
                  Help families with packing, loading, and moving services with care and professionalism.
                </p>
                <ul className="text-gray-600 space-y-1">
                  <li>• Ability to lift heavy items</li>
                  <li>• Customer service experience preferred</li>
                  <li>• Team player attitude</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Application Section */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg shadow-lg p-8 text-center border-2 border-amber-200">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Ready to Join Our Team?</h2>
              <p className="text-xl mb-8 text-gray-800">
                We'd love to hear from you! Send us your application today.
              </p>
              
              <div className="bg-white rounded-lg p-6 mb-6 border border-amber-200">
                <div className="flex items-center justify-center mb-4">
                  <Mail className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Apply Today</h3>
                <p className="text-gray-700 mb-4">
                  If you want to be a part of our team, you can apply directly at:
                </p>
                <a 
                  href="mailto:careers@myhomebuddy.ca?subject=Job Application - HomeBuddy Services"
                  className="inline-flex items-center space-x-2 bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>careers@myhomebuddy.ca</span>
                </a>
              </div>
              
              <div className="text-sm text-gray-700">
                <p className="mb-2">
                  <strong>Please include in your email:</strong>
                </p>
                <ul className="text-left max-w-md mx-auto space-y-1">
                  <li>• Your full name and contact information</li>
                  <li>• Position you're interested in</li>
                  <li>• Brief description of your relevant experience</li>
                  <li>• Your availability and preferred schedule</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;