import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full overflow-hidden shadow-sm">
                <img 
                  src="https://customer-assets.emergentagent.com/job_cleancut-1/artifacts/84hzv07p_Screenshot%202025-09-22%20at%203.04.16%E2%80%AFPM%20copy.png" 
                  alt="Lawn Mower Service" 
                  className="w-12 h-12 object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">HomeBuddy Services</span>
                <span className="text-sm text-gray-400 uppercase tracking-wider">Your Home's Buddy</span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Professional home services including cleaning, lawn care, and packing assistance. 
              Your trusted buddy for all household needs.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/myhomebuddy_services" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services/cleaning" className="text-gray-400 hover:text-amber-400 transition-colors">House Cleaning</Link></li>
              <li><Link to="/services/lawn" className="text-gray-400 hover:text-amber-400 transition-colors">Lawn Mowing</Link></li>
              <li><Link to="/services/packing" className="text-gray-400 hover:text-amber-400 transition-colors">Packing & Moving</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-amber-400 transition-colors">All Services</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/booking" className="text-gray-400 hover:text-amber-400 transition-colors">Book Service</Link></li>
              <li><Link to="/quote" className="text-gray-400 hover:text-amber-400 transition-colors">Get Quote</Link></li>
              <li><Link to="/reviews" className="text-gray-400 hover:text-amber-400 transition-colors">Customer Reviews</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-amber-400 transition-colors">About HomeBuddy</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-amber-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">Vancouver, BC</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">(778) 710-4574</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">support@myhomebuddy.ca</span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <div className="text-gray-400">
                  <div>Mon-Fri: 8AM-8PM</div>
                  <div>Sat-Sun: 9AM-6PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 HomeBuddy Services. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};