import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-amber-600 rounded-full">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C10.9 2 10 2.9 10 4C10 5.1 10.9 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2ZM21 9V7L19 5L17 7V9C17 9.55 16.45 10 15.9 10H14.1C13.54 10 13 9.45 13 8.9V7.9C13 7.4 12.6 7 12.1 7H11.9C11.4 7 11 7.4 11 7.9V8.9C11 9.45 10.46 10 9.9 10H8.1C7.55 10 7 9.55 7 9V7L5 5L3 7V9C3 10.1 3.9 11 5 11H8V13H7C6.45 13 6 13.45 6 14V16C6 16.55 6.45 17 7 17H8V19H16V17H17C17.55 17 18 16.55 18 16V14C18 13.45 17.55 13 17 13H16V11H19C20.1 11 21 10.1 21 9Z"/>
                </svg>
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
              <Facebook size={20} className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              <Instagram size={20} className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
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
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">123 Service Street, City, State 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">info@homeservepro.com</span>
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
              © 2024 HomeBuddy Services. All rights reserved.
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