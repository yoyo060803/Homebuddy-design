# Coupon System - Booking Page Updates

## Changes Needed in Booking.jsx

### 1. Add State Variables (after line 35)
```javascript
const [couponCode, setCouponCode] = useState('');
const [couponValid, setCouponValid] = useState(null);
const [couponData, setCouponData] = useState(null);
const [validatingCoupon, setValidatingCoupon] = useState(false);
```

### 2. Add Coupon Validation Function (after line 213)
```javascript
const validateCoupon = async () => {
  if (!couponCode.trim()) {
    toast.error('Please enter a coupon code');
    return;
  }

  const price = calculatePrice();
  if (price === 0) {
    toast.error('Please select a service first');
    return;
  }

  setValidatingCoupon(true);
  
  try {
    const response = await fetch(`${BACKEND_URL}/api/coupons/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: couponCode,
        total_amount: price
      })
    });

    const data = await response.json();
    
    if (data.valid) {
      setCouponValid(true);
      setCouponData(data);
      toast.success(data.message);
    } else {
      setCouponValid(false);
      setCouponData(null);
      toast.error(data.message);
    }
  } catch (error) {
    console.error('Error validating coupon:', error);
    toast.error('Failed to validate coupon');
    setCouponValid(false);
    setCouponData(null);
  } finally {
    setValidatingCoupon(false);
  }
};

const removeCoupon = () => {
  setCouponCode('');
  setCouponValid(null);
  setCouponData(null);
};

const getFinalPrice = () => {
  const basePrice = calculatePrice();
  if (couponValid && couponData) {
    return couponData.final_amount;
  }
  return basePrice;
};

const getDiscountAmount = () => {
  if (couponValid && couponData) {
    return couponData.discount_amount;
  }
  return 0;
};
```

### 3. Update handleSubmit Function (around line 320-370)
Replace the booking data object with:
```javascript
const bookingData = {
  service: selectedService,
  customer_name: formData.name,
  customer_email: formData.email,
  customer_phone: formData.phone,
  service_address: formData.address,
  service_date: selectedDate.toISOString().split('T')[0],
  service_time: selectedTime,
  selected_areas: selectedAreas,
  selected_sizes: selectedSizes,
  duration: selectedService === 'House Cleaning' ? calculateDuration() : selectedDuration,
  estimated_cost: calculatePrice(),
  notes: formData.notes,
  coupon_code: couponValid ? couponCode : null,
  discount_amount: getDiscountAmount(),
  final_cost: getFinalPrice()
};
```

And after successful booking, redirect to thank you page:
```javascript
// After booking is successful
navigate('/thank-you', { 
  state: { bookingData: bookingData } 
});
```

### 4. Add Coupon Input Section (around line 860, before "Estimated Cost")
```javascript
{/* Coupon Code Section */}
{calculatePrice() > 0 && (
  <div className="border-t pt-3 mt-3">
    <Label className="text-sm font-medium text-gray-700 mb-2 block">
      Have a Coupon Code?
    </Label>
    
    <div className="flex gap-2">
      <Input
        type="text"
        placeholder="Enter coupon code"
        value={couponCode}
        onChange={(e) => {
          setCouponCode(e.target.value.toUpperCase());
          if (couponValid !== null) {
            setCouponValid(null);
            setCouponData(null);
          }
        }}
        className={`flex-1 uppercase ${
          couponValid === true ? 'border-green-500' : 
          couponValid === false ? 'border-red-500' : ''
        }`}
        disabled={validatingCoupon}
      />
      <Button
        type="button"
        onClick={validateCoupon}
        disabled={validatingCoupon || !couponCode.trim()}
        className="bg-amber-600 hover:bg-amber-700"
      >
        {validatingCoupon ? 'Checking...' : 'Apply'}
      </Button>
    </div>

    {couponValid === true && couponData && (
      <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded flex items-center justify-between">
        <span className="text-sm text-green-700 font-medium">
          ✓ {couponData.discount_percentage}% discount applied
        </span>
        <button
          type="button"
          onClick={removeCoupon}
          className="text-xs text-red-600 hover:text-red-700 font-medium"
        >
          Remove
        </button>
      </div>
    )}

    {couponValid === false && (
      <p className="mt-2 text-sm text-red-600">
        ✗ Invalid or expired coupon code
      </p>
    )}
  </div>
)}

{/* Price Summary */}
{calculatePrice() > 0 && (
  <div className="border-t pt-3 mt-3 space-y-2">
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-600">Subtotal:</span>
      <span className="font-medium">${calculatePrice().toFixed(2)}</span>
    </div>
    
    {couponValid && couponData && (
      <div className="flex justify-between items-center text-sm text-green-600">
        <span>Discount ({couponData.discount_percentage}%):</span>
        <span className="font-medium">-${getDiscountAmount().toFixed(2)}</span>
      </div>
    )}
    
    <div className="flex justify-between items-center pt-2 border-t">
      <span className="font-bold text-emerald-800">Total:</span>
      <span className="text-2xl font-bold text-emerald-600">
        ${getFinalPrice().toFixed(2)}
      </span>
    </div>
  </div>
)}
```

## Implementation Steps
1. Open Booking.jsx
2. Add the state variables
3. Add the validation functions
4. Update handleSubmit to include coupon data and redirect to /thank-you
5. Add the coupon input section in the booking summary card
6. Replace the simple "Estimated Cost" with the detailed price summary