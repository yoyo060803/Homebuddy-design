# Where to Find the Coupon Code Field

## Location

The coupon code input field appears in the **"Booking Summary"** card on the **RIGHT SIDE** of the booking page.

## When Does It Appear?

The Booking Summary card (and coupon field) only shows up after you:

1. ✅ **Select a Service** (e.g., House Cleaning, Lawn Mowing, etc.)
2. ✅ **Select Date** from the calendar
3. ✅ **Select Areas/Duration**:
   - For House Cleaning: Check at least one room
   - For other services: Choose a duration
4. ✅ **Price Calculated** (must be > $0)

## Page Layout

```
┌─────────────────────────────────────────────────────────┐
│                     BOOKING PAGE                         │
├──────────────────────────────┬──────────────────────────┤
│                              │                          │
│   LEFT SIDE (Main Form)      │   RIGHT SIDE (Summary)   │
│                              │                          │
│   - Select Service           │   📋 Booking Summary     │
│   - Full Name                │   ├─ Service             │
│   - Email                    │   ├─ Date & Time         │
│   - Phone                    │   ├─ Selected Areas      │
│   - Address                  │   │                      │
│   - Special Instructions     │   ├─ 💳 COUPON CODE     │
│   - Terms Checkbox           │   │   [Enter code]       │
│   - [Confirm Booking]        │   │   [Apply Button]     │
│                              │   │                      │
│                              │   ├─ Subtotal: $XX.XX    │
│                              │   ├─ Discount: -$X.XX    │
│                              │   └─ Total: $XX.XX       │
│                              │                          │
└──────────────────────────────┴──────────────────────────┘
```

## Step-by-Step to See Coupon Field

1. Go to: https://myhomebuddy.ca/booking

2. **Select a Service:**
   - Click "Choose a service" dropdown
   - Select "House Cleaning" (or any service)

3. **Select Areas** (for House Cleaning):
   - Check boxes appear for rooms
   - Check at least one room (Kitchen, Bathroom, etc.)
   
   OR
   
   **Select Duration** (for other services):
   - A duration dropdown appears
   - Select hours needed

4. **Select Date:**
   - Click a date on the calendar on the right

5. **Select Time:**
   - Time slots appear
   - Click a time slot

6. **Look at the RIGHT SIDE:**
   - The "Booking Summary" card appears
   - Scroll down in that card
   - You'll see "Have a Coupon Code?" section
   - Input field and "Apply" button

## What the Coupon Section Looks Like

```
┌─────────────────────────────────┐
│  Have a Coupon Code?            │
│                                 │
│  [ENTER CODE HERE]  [Apply]     │
│                                 │
│  ✓ 20% discount applied         │
│  [Remove]                       │
│                                 │
│  ─────────────────────────────  │
│  Subtotal:          $100.00     │
│  Discount (20%):     -$20.00    │
│  ─────────────────────────────  │
│  Total:              $80.00     │
└─────────────────────────────────┘
```

## Testing with a Coupon

1. Create a test coupon first:
   - Go to: https://myhomebuddy.ca/admin/coupons
   - Click "Add New Coupon"
   - Code: TEST20
   - Discount: 20%
   - Usage Limit: 100
   - Click "Create Coupon"

2. Go back to booking page
3. Fill out the form as described above
4. In the coupon field (right side), enter: TEST20
5. Click "Apply"
6. You should see:
   - Green checkmark
   - "20% discount applied"
   - Updated total price

## If You Still Don't See It

**Check Screen Size:**
- On mobile/small screens, the Booking Summary appears BELOW the form
- Scroll down after filling the form
- The coupon field will be there

**Check Console for Errors:**
- Press F12 (Developer Tools)
- Look for any JavaScript errors
- If errors exist, the summary might not render

**Verify You Completed All Steps:**
- Service selected? ✓
- Areas/Duration selected? ✓
- Date selected? ✓
- Time selected? ✓
- Price showing in summary? ✓

If all above are checked, the coupon field MUST be visible in the Booking Summary card!

## Backend Required

**Note:** The coupon validation requires the backend to be running.

If backend is NOT running:
- Coupon field will still show
- But clicking "Apply" won't work
- You'll see an error

To use coupons, you need:
- Backend deployed and running
- MongoDB connected
- API endpoint accessible at: https://myhomebuddy.ca/api/coupons/validate
