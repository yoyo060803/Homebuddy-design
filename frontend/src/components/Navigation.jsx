import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, Phone, MapPin } from 'lucide-react';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Book Now', path: '/booking' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-100 backdrop-blur supports-[backdrop-filter]:bg-yellow-100/95 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center space-x-3">
              {/* Icon representation */}
              <div className="flex items-center justify-center w-10 h-10 bg-gray-800 rounded-full">
                <div className="text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C10.9 2 10 2.9 10 4C10 5.1 10.9 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2ZM21 9V7L19 5L17 7V9C17 9.55 16.45 10 15.9 10H14.1C13.54 10 13 9.45 13 8.9V7.9C13 7.4 12.6 7 12.1 7H11.9C11.4 7 11 7.4 11 7.9V8.9C11 9.45 10.46 10 9.9 10H8.1C7.55 10 7 9.55 7 9V7L5 5L3 7V9C3 10.1 3.9 11 5 11H8V13H7C6.45 13 6 13.45 6 14V16C6 16.55 6.45 17 7 17H8V19H16V17H17C17.55 17 18 16.55 18 16V14C18 13.45 17.55 13 17 13H16V11H19C20.1 11 21 10.1 21 9Z"/>
                  </svg>
                </div>
              </div>
              
              {/* Text branding */}
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-900 leading-tight tracking-tight">
                  HomeBuddy Services
                </span>
                <span className="text-xs text-gray-700 -mt-1 tracking-wider uppercase">
                  Your Home's Buddy
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-800 hover:text-amber-700 font-medium transition-colors duration-200 hover:scale-105 transform text-lg"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm text-gray-700 bg-white/70 px-4 py-2 rounded-full shadow-sm">
              <Phone size={18} />
              <span className="font-medium">(555) 123-4567</span>
            </div>
            <Button 
              onClick={() => navigate('/quote')}
              className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 px-6 py-2.5 text-base font-semibold"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Menu size={28} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-yellow-50">
              <div className="flex flex-col space-y-6 mt-6">
                {/* Mobile Logo */}
                <div className="flex justify-center pb-4 border-b border-amber-200">
                  <div className="flex flex-col items-center space-y-1">
                    <div className="flex items-center justify-center w-12 h-12 bg-gray-800 rounded-full">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2C10.9 2 10 2.9 10 4C10 5.1 10.9 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2ZM21 9V7L19 5L17 7V9C17 9.55 16.45 10 15.9 10H14.1C13.54 10 13 9.45 13 8.9V7.9C13 7.4 12.6 7 12.1 7H11.9C11.4 7 11 7.4 11 7.9V8.9C11 9.45 10.46 10 9.9 10H8.1C7.55 10 7 9.55 7 9V7L5 5L3 7V9C3 10.1 3.9 11 5 11H8V13H7C6.45 13 6 13.45 6 14V16C6 16.55 6.45 17 7 17H8V19H16V17H17C17.55 17 18 16.55 18 16V14C18 13.45 17.55 13 17 13H16V11H19C20.1 11 21 10.1 21 9Z"/>
                      </svg>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-gray-900">HomeBuddy Services</div>
                      <div className="text-xs text-gray-700 uppercase tracking-wider">Your Home's Buddy</div>
                    </div>
                  </div>
                </div>
                
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-gray-800 hover:text-amber-700 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-amber-200">
                  <div className="flex items-center space-x-2 text-gray-700 mb-4 bg-white/70 px-3 py-2 rounded-lg">
                    <Phone size={16} />
                    <span>(555) 123-4567</span>
                  </div>
                  <Button 
                    onClick={() => {
                      setIsOpen(false);
                      navigate('/quote');
                    }}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};