import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Star, Filter, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { mockData } from '../data/mock';

export default function Reviews() {
  const [filter, setFilter] = useState('all');
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    customer: '',
    service: '',
    rating: 5,
    comment: ''
  });

  const filteredReviews = filter === 'all' 
    ? mockData.reviews 
    : mockData.reviews.filter(review => review.service.toLowerCase().includes(filter.toLowerCase()));

  const averageRating = mockData.reviews.reduce((sum, review) => sum + review.rating, 0) / mockData.reviews.length;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (!newReview.customer || !newReview.service || !newReview.comment) {
      toast.error("Please fill in all fields");
      return;
    }

    // Mock review submission
    const reviewData = {
      id: Date.now(),
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    };

    console.log('Review submitted:', reviewData);
    toast.success("Thank you for your review! It will be published shortly.");
    
    // Reset form
    setNewReview({
      customer: '',
      service: '',
      rating: 5,
      comment: ''
    });
    setShowAddReview(false);
  };

  const handleInputChange = (field, value) => {
    setNewReview(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Customer Reviews
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              See what our customers are saying about our services
            </p>
            
            {/* Rating Overview */}
            <div className="bg-white rounded-lg p-8 shadow-lg inline-block">
              <div className="flex items-center justify-center space-x-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600">{averageRating.toFixed(1)}</div>
                  <div className="flex items-center justify-center space-x-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mt-2">Average Rating</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600">{mockData.reviews.length}</div>
                  <p className="text-gray-600 mt-2">Total Reviews</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600">98%</div>
                  <p className="text-gray-600 mt-2">Satisfaction Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter and Add Review */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <Filter size={20} className="text-gray-600" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="cleaning">House Cleaning</SelectItem>
                  <SelectItem value="lawn">Lawn Mowing</SelectItem>
                  <SelectItem value="packing">Packing & Moving</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              onClick={() => setShowAddReview(!showAddReview)}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Write a Review
            </Button>
          </div>

          {/* Add Review Form */}
          {showAddReview && (
            <Card className="mb-8 shadow-lg border-0">
              <CardHeader>
                <CardTitle>Share Your Experience</CardTitle>
                <CardDescription>Help others by sharing your experience with our services</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customer">Your Name</Label>
                      <Input
                        id="customer"
                        value={newReview.customer}
                        onChange={(e) => handleInputChange('customer', e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reviewService">Service Used</Label>
                      <Select value={newReview.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select service" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockData.services.map((service) => (
                            <SelectItem key={service.id} value={service.name}>
                              {service.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Rating</Label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => handleInputChange('rating', rating)}
                          className="p-1"
                        >
                          <Star 
                            size={24} 
                            className={rating <= newReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-gray-600">({newReview.rating} star{newReview.rating !== 1 ? 's' : ''})</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="comment">Your Review</Label>
                    <Textarea
                      id="comment"
                      value={newReview.comment}
                      onChange={(e) => handleInputChange('comment', e.target.value)}
                      placeholder="Share your experience with our service..."
                      rows={4}
                    />
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
                      Submit Review
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowAddReview(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Reviews Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredReviews.map((review) => (
              <Card key={review.id} className="shadow-lg border-0 bg-white hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                        <span className="text-emerald-700 font-semibold text-lg">
                          {review.customer.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{review.customer}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="text-xs">
                            {review.service}
                          </Badge>
                          <span className="text-gray-500 text-sm">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} 
                        />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No reviews found for the selected filter.</p>
            </div>
          )}

          {/* Stats Section */}
          <div className="mt-16 bg-white rounded-lg p-8 shadow-lg">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Review Statistics</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="text-2xl font-bold text-emerald-600">95%</div>
                <p className="text-gray-600">5-Star Reviews</p>
              </div>
              <div className="space-y-2">
                <Star className="w-8 h-8 text-yellow-500 mx-auto" />
                <div className="text-2xl font-bold text-emerald-600">4.9</div>
                <p className="text-gray-600">Average Rating</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center mx-auto text-white font-bold">
                  R
                </div>
                <div className="text-2xl font-bold text-emerald-600">100%</div>
                <p className="text-gray-600">Would Recommend</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}