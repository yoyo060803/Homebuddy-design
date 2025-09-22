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
          <Link to="/" className="flex items-center space-x-4">
            <img 
              src="https://customer-assets.emergentagent.com/job_cleancut-1/artifacts/vwpi6iy1_ChatGPT%20Image%20Sep%2022%2C%202025%2C%2003_09_43%20PM.png" 
              alt="HomeBuddy Services Logo" 
              className="h-16 w-auto rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            />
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
                  <img 
                    src="https://customer-assets.emergentagent.com/job_cleancut-1/artifacts/vwpi6iy1_ChatGPT%20Image%20Sep%2022%2C%202025%2C%2003_09_43%20PM.png" 
                    alt="HomeBuddy Services Logo" 
                    className="h-12 w-auto rounded-lg shadow-sm"
                  />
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