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
                  <path d="M12 2C12.55 2 13 2.45 13 3C13 3.55 12.55 4 12 4C11.45 4 11 3.55 11 3C11 2.45 11.45 2 12 2ZM10 6H14C14.55 6 15 6.45 15 7V8H16V10H15V11H14L13 13V16H15V18H9V16H11V13L10 11H9V10H8V8H9V7C9 6.45 9.45 6 10 6ZM6 14C4.9 14 4 14.9 4 16S4.9 18 6 18 8 17.1 8 16 7.1 14 6 14ZM18 14C16.9 14 16 14.9 16 16S16.9 18 18 18 20 17.1 20 16 19.1 14 18 14ZM9 16H15C15 17.1 14.1 18 13 18H11C9.9 18 9 17.1 9 16Z"/>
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