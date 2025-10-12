# Images to Replace Before Upload

The homepage now uses local images from `myhomebuddy.ca`. You need to replace these placeholder images with actual photos:

## Images to Upload and Replace

### 1. Service Images (used in "Our Services" section)
**Location:** `/app/ionos-deployment/ionos-upload/`

- **service-cleaning.jpg** - House cleaning service image
  - Recommended: Professional cleaner with supplies, clean home interior
  - Size: ~400x300px or larger
  
- **service-lawn.jpg** - Lawn mowing service image  
  - Recommended: Lawn mower, green grass, professional doing lawn work
  - Size: ~400x300px or larger
  
- **service-moving.jpg** - Packing & moving service image
  - Recommended: Moving boxes, professional movers, packing materials
  - Size: ~400x300px or larger

### 2. Team Member Images (used in "Meet the Team" section)

- **team-member-1.jpg** - Sarah Johnson (Cleaning Specialist)
  - Recommended: Professional photo of team member in HomeBuddy yellow shirt
  - Size: ~300x400px or larger (portrait orientation)
  
- **team-member-2.jpg** - Mike Chen (Moving Specialist)
  - Recommended: Professional photo of team member in HomeBuddy yellow shirt
  - Size: ~300x400px or larger (portrait orientation)

### 3. Hero Image (ALREADY SET)
✅ **homebuddy-logo.png** - Currently used as hero image (lawn mower logo)
- This is already correct and will display your HomeBuddy logo

## Existing Images (DON'T REPLACE)
These are already correct:
- ✅ homebuddy-logo.png (main logo)
- ✅ homebuddy_hero_1600x900.jpg (OG image)
- ✅ homebuddy_og_1200x630.jpg (social media preview)
- ✅ favicon.ico (website icon)

## How to Replace

1. **Prepare your images:**
   - Take or find professional photos
   - Optimize them (compress to web-friendly sizes)
   - Name them exactly as listed above

2. **Upload to IONOS:**
   - Navigate to your web root where index.html is
   - Upload and REPLACE these 5 images:
     - service-cleaning.jpg
     - service-lawn.jpg  
     - service-moving.jpg
     - team-member-1.jpg
     - team-member-2.jpg

3. **Test:**
   - Visit https://myhomebuddy.ca
   - Check that all images display correctly
   - Services section should show your service photos
   - Team section should show your team members

## Current Status

✅ All image URLs use: `https://myhomebuddy.ca/[image-name]`
✅ Hero image uses: `https://myhomebuddy.ca/homebuddy-logo.png` (lawn mower logo)
✅ No external URLs (no Unsplash)
✅ Pre-rendering: ENABLED
✅ Backend URL: https://myhomebuddy.ca

## Recommended Image Sizes

- Service cards: 800x600px (4:3 ratio)
- Team photos: 600x800px (3:4 ratio, portrait)
- All images: JPG format, optimized for web (<200KB each)
