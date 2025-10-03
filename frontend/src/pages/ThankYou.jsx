import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { CheckCircle, Calendar, Clock, MapPin, DollarSign, Tag } from 'lucide-react';
import SEO from '../components/SEO';

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  if (!bookingData) {
    // Redirect to home if no booking data
    React.useEffect(() => {
      navigate('/');
    }, [navigate]);
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50 py-12 px-4">
      <SEO 
        title="Booking Confirmed - HomeBuddy Services"
        description="Thank you for booking with HomeBuddy Services"
      />
      
      <div className="container mx-auto max-w-3xl">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Thank You for Booking with HomeBuddy Services!
          </h1>
          
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Please wait for a confirmation from us. Till then just sit back and relax as you have booked HomeBuddy Services - Your Home's Buddy!
          </p>
        </div>

        {/* Booking Summary Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b">
            Booking Summary
          </h2>
          
          <div className="space-y-4">
            {/* Service */}
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-amber-700 font-bold">📋</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Service</p>
                <p className="text-lg font-semibold text-gray-900">{bookingData.service}</p>
              </div>
            </div>

            {/* Customer Info */}
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-700 font-bold">👤</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Customer</p>
                <p className="text-lg font-semibold text-gray-900">{bookingData.customer_name}</p>
                <p className="text-sm text-gray-600">{bookingData.customer_email}</p>
                <p className="text-sm text-gray-600">{bookingData.customer_phone}</p>
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex items-start space-x-3">
              <Calendar className="w-10 h-10 text-purple-600 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="text-lg font-semibold text-gray-900">{bookingData.service_date}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Clock className="w-10 h-10 text-orange-600 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="text-lg font-semibold text-gray-900">{bookingData.service_time}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3">
              <MapPin className="w-10 h-10 text-red-600 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Service Address</p>
                <p className="text-lg font-semibold text-gray-900">{bookingData.service_address}</p>
              </div>
            </div>

            {/* Selected Areas */}
            {bookingData.selected_areas && bookingData.selected_areas.length > 0 && (
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-700 font-bold">🏠</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Selected Areas</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {bookingData.selected_areas.map((area, index) => (
                      <span key={index} className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Duration */}
            {bookingData.duration && (
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-indigo-700" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="text-lg font-semibold text-gray-900">{bookingData.duration} hour{bookingData.duration !== 1 ? 's' : ''}</p>
                </div>
              </div>
            )}

            {/* Cost Breakdown */}
            <div className="pt-4 border-t">
              <div className="flex items-start space-x-3">
                <DollarSign className="w-10 h-10 text-emerald-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-2">Cost Breakdown</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Estimated Cost:</span>
                      <span className="font-semibold text-gray-900">${bookingData.estimated_cost?.toFixed(2)}</span>
                    </div>
                    
                    {bookingData.coupon_code && (
                      <>
                        <div className="flex justify-between items-center text-green-600">
                          <span className="flex items-center">
                            <Tag className="w-4 h-4 mr-1" />
                            Coupon ({bookingData.coupon_code}):
                          </span>
                          <span className="font-semibold">-${bookingData.discount_amount?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t text-lg">
                          <span className="font-bold text-gray-900">Final Cost:</span>
                          <span className="font-bold text-emerald-600">${bookingData.final_cost?.toFixed(2)}</span>
                        </div>
                      </>
                    )}
                    
                    {!bookingData.coupon_code && (
                      <div className="flex justify-between items-center pt-2 border-t text-lg">
                        <span className="font-bold text-gray-900">Total:</span>
                        <span className="font-bold text-emerald-600">${bookingData.estimated_cost?.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {bookingData.notes && (
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-700 font-bold">📝</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Special Instructions</p>
                  <p className="text-base text-gray-900">{bookingData.notes}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-amber-100 border-2 border-amber-300 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">What Happens Next?</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">1.</span>
              <span>We'll review your booking request within 24 hours</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">2.</span>
              <span>You'll receive a confirmation email with all the details</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">3.</span>
              <span>Our professional team will arrive at your scheduled time</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">4.</span>
              <span>Sit back, relax, and let HomeBuddy take care of everything!</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate('/booking')}
            className="bg-amber-600 text-white hover:bg-amber-700 px-8 py-4 text-lg font-semibold"
          >
            Book Another Service
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/')}
            className="border-2 border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-4 text-lg font-semibold"
          >
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
