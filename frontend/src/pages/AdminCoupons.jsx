import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Trash2, Edit, Plus, Tag, Percent, Users, ToggleLeft, ToggleRight } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  
  const [formData, setFormData] = useState({
    code: '',
    discount_percentage: '',
    usage_limit: '',
    active: true
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/coupons.php`);
      const data = await response.json();
      setCoupons(data);
    } catch (error) {
      console.error('Error fetching coupons:', error);
      toast.error('Failed to load coupons');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.code || !formData.discount_percentage || !formData.usage_limit) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      if (editingCoupon) {
        // Update existing coupon
        const response = await fetch(`${BACKEND_URL}/api/coupons.php?id=${editingCoupon.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            discount_percentage: parseFloat(formData.discount_percentage),
            usage_limit: parseInt(formData.usage_limit),
            active: formData.active
          })
        });

        if (response.ok) {
          toast.success('Coupon updated successfully!');
          fetchCoupons();
          resetForm();
        } else {
          throw new Error('Failed to update coupon');
        }
      } else {
        // Create new coupon
        const response = await fetch(`${BACKEND_URL}/api/coupons.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: formData.code.toUpperCase(),
            discount_percentage: parseFloat(formData.discount_percentage),
            usage_limit: parseInt(formData.usage_limit),
            active: formData.active
          })
        });

        if (response.ok) {
          toast.success('Coupon created successfully!');
          fetchCoupons();
          resetForm();
        } else {
          const error = await response.json();
          throw new Error(error.detail || 'Failed to create coupon');
        }
      }
    } catch (error) {
      console.error('Error saving coupon:', error);
      toast.error(error.message);
    }
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      discount_percentage: coupon.discount_percentage.toString(),
      usage_limit: coupon.usage_limit.toString(),
      active: coupon.active
    });
    setShowAddForm(true);
  };

  const handleDelete = async (couponId) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) {
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/coupons.php?id=${couponId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        toast.success('Coupon deleted successfully!');
        fetchCoupons();
      } else {
        throw new Error('Failed to delete coupon');
      }
    } catch (error) {
      console.error('Error deleting coupon:', error);
      toast.error('Failed to delete coupon');
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      discount_percentage: '',
      usage_limit: '',
      active: true
    });
    setEditingCoupon(null);
    setShowAddForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Coupon Management</h1>
          <p className="text-gray-600">Create and manage discount coupons for your customers</p>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</span>
                <Button variant="ghost" size="sm" onClick={resetForm}>Cancel</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coupon Code
                    </label>
                    <Input
                      type="text"
                      placeholder="SAVE20"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      disabled={editingCoupon !== null}
                      className="uppercase"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Discount Percentage (%)
                    </label>
                    <Input
                      type="number"
                      placeholder="20"
                      min="1"
                      max="100"
                      step="0.01"
                      value={formData.discount_percentage}
                      onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Usage Limit
                    </label>
                    <Input
                      type="number"
                      placeholder="100"
                      min="1"
                      value={formData.usage_limit}
                      onChange={(e) => setFormData({ ...formData, usage_limit: e.target.value })}
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-3 pt-6">
                    <input
                      type="checkbox"
                      id="active"
                      checked={formData.active}
                      onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                      className="w-5 h-5 text-amber-600 rounded"
                    />
                    <label htmlFor="active" className="text-sm font-medium text-gray-700">
                      Active
                    </label>
                  </div>
                </div>

                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  {editingCoupon ? 'Update Coupon' : 'Create Coupon'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Add Button */}
        {!showAddForm && (
          <Button
            onClick={() => setShowAddForm(true)}
            className="mb-6 bg-amber-600 hover:bg-amber-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Coupon
          </Button>
        )}

        {/* Coupons List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <Card key={coupon.id} className={`${coupon.active ? '' : 'opacity-60'}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Tag className="w-5 h-5 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">{coupon.code}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(coupon)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(coupon.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-600">
                      <Percent className="w-4 h-4 mr-1" />
                      Discount:
                    </span>
                    <span className="text-lg font-semibold text-emerald-600">
                      {coupon.discount_percentage}% OFF
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-1" />
                      Usage:
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {coupon.times_used} / {coupon.usage_limit}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-gray-600">Status:</span>
                    <div className="flex items-center space-x-1">
                      {coupon.active ? (
                        <>
                          <ToggleRight className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-medium text-green-600">Active</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="w-5 h-5 text-gray-400" />
                          <span className="text-sm font-medium text-gray-600">Inactive</span>
                        </>
                      )}
                    </div>
                  </div>

                  {coupon.times_used >= coupon.usage_limit && (
                    <div className="bg-red-50 border border-red-200 rounded p-2 mt-2">
                      <p className="text-xs text-red-800 text-center font-medium">
                        Usage limit reached
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {coupons.length === 0 && (
          <div className="text-center py-12">
            <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Coupons Yet</h3>
            <p className="text-gray-600 mb-6">Create your first coupon to offer discounts to customers</p>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Coupon
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
