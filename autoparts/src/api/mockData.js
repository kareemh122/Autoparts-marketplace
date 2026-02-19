// Comprehensive Mock Data for AutoParts Marketplace Premium Demo
// This provides rich sample data for all features

// ============== CATEGORIES ==============
export const mockCategories = [
  { id: "1", name_en: "Suspension & Brakes", name_ar: "التعليق والفرامل", slug: "suspension-brakes", icon: "Car", image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400", is_active: true, sort_order: 1, product_count: 24 },
  { id: "2", name_en: "Engine & Accessories", name_ar: "المحرك والإكسسوارات", slug: "engine-accessories", icon: "Cog", image: "https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=400", is_active: true, sort_order: 2, product_count: 36 },
  { id: "3", name_en: "Cooling & Air Conditioning", name_ar: "التبريد وتكييف الهواء", slug: "cooling-ac", icon: "Wind", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400", is_active: true, sort_order: 3, product_count: 18 },
  { id: "4", name_en: "Transmission & Drivetrain", name_ar: "ناقل الحركة", slug: "transmission", icon: "Settings", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400", is_active: true, sort_order: 4, product_count: 21 },
  { id: "5", name_en: "Electrical & Lighting", name_ar: "الكهرباء والإضاءة", slug: "electrical-lighting", icon: "Lightbulb", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400", is_active: true, sort_order: 5, product_count: 42 },
  { id: "6", name_en: "Exhaust System", name_ar: "نظام العادم", slug: "exhaust-system", icon: "Flame", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400", is_active: true, sort_order: 6, product_count: 15 },
  { id: "7", name_en: "Tires & Rims", name_ar: "الإطارات والجنوط", slug: "tires-rims", icon: "Circle", image: "https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=400", is_active: true, sort_order: 7, product_count: 28 },
  { id: "8", name_en: "Body & Glass", name_ar: "الهيكل والزجاج", slug: "body-glass", icon: "Square", image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=400", is_active: true, sort_order: 8, product_count: 33 },
  { id: "9", name_en: "Oils & Filters", name_ar: "الزيوت والفلاتر", slug: "oils-filters", icon: "Droplet", image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400", is_active: true, sort_order: 9, product_count: 45 },
  { id: "10", name_en: "Accessories & Tools", name_ar: "الإكسسوارات والأدوات", slug: "accessories-tools", icon: "Wrench", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400", is_active: true, sort_order: 10, product_count: 56 },
  { id: "11", name_en: "Fuel System", name_ar: "نظام الوقود", slug: "fuel-system", icon: "Fuel", image: "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=400", is_active: true, sort_order: 11, product_count: 19 },
  { id: "12", name_en: "Interior & Safety", name_ar: "الداخلية والسلامة", slug: "interior-safety", icon: "Shield", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400", is_active: true, sort_order: 12, product_count: 38 },
  { id: "13", name_en: "Performance Parts", name_ar: "قطع الأداء", slug: "performance", icon: "Zap", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400", is_active: true, sort_order: 13, product_count: 22 },
];

// ============== PRODUCTS (50+) ==============
export const mockProducts = [
  // Suspension & Brakes
  { id: "1", name_en: "Premium Ceramic Brake Pads", name_ar: "فحمات فرامل سيراميك", slug: "ceramic-brake-pads", sku: "BP-001", category_id: "1", description_en: "High-performance ceramic brake pads for smooth braking.", price: 850, sale_price: 699, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], quantity: 45, is_featured: true, is_active: true, compatible_cars: ["Toyota Camry 2018-2024", "Honda Accord 2018-2024"], rating: 4.8, review_count: 124, sold_count: 567 },
  { id: "2", name_en: "Performance Shock Absorbers", name_ar: "مساعدين رياضية", slug: "shock-absorbers", sku: "SA-001", category_id: "1", description_en: "High-quality shock absorbers for smooth ride.", price: 2500, sale_price: null, images: ["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], quantity: 18, is_featured: true, is_active: true, compatible_cars: ["Universal Fit"], rating: 4.6, review_count: 89, sold_count: 234 },
  { id: "3", name_en: "Brake Rotors Set", name_ar: "ديسكات فرامل", slug: "brake-rotors", sku: "BR-001", category_id: "1", description_en: "Ventilated brake rotors for better heat dissipation.", price: 1200, sale_price: 999, images: ["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], quantity: 32, is_featured: false, is_active: true, compatible_cars: ["Toyota Corolla 2019-2024"], rating: 4.7, review_count: 67, sold_count: 189 },
  
  // Engine & Accessories
  { id: "4", name_en: "Engine Air Filter Performance", name_ar: "فلتر هواء رياضي", slug: "air-filter-performance", sku: "AF-001", category_id: "2", description_en: "High-flow performance air filter.", price: 180, sale_price: null, images: ["https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=600"], quantity: 85, is_featured: true, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 156, sold_count: 423 },
  { id: "5", name_en: "Timing Belt Kit", name_ar: "طقم سير كاتينة", slug: "timing-belt-kit", sku: "TB-001", category_id: "2", description_en: "Complete timing belt kit with tensioner.", price: 1800, sale_price: 1599, images: ["https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=600"], quantity: 22, is_featured: false, is_active: true, compatible_cars: ["Hyundai Elantra 2016-2020"], rating: 4.9, review_count: 45, sold_count: 128 },
  { id: "6", name_en: "Spark Plugs Iridium Set", name_ar: "بوجيهات إيريديوم", slug: "spark-plugs-iridium", sku: "SP-001", category_id: "2", description_en: "Premium iridium spark plugs for better performance.", price: 450, sale_price: 380, images: ["https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=600"], quantity: 120, is_featured: true, is_active: true, compatible_cars: ["Most Japanese Cars"], rating: 4.7, review_count: 234, sold_count: 756 },
  
  // Electrical & Lighting
  { id: "7", name_en: "LED Headlight Bulbs H7", name_ar: "لمبات LED H7", slug: "led-headlight-h7", sku: "LED-H7", category_id: "5", description_en: "Super bright 6000K LED headlights.", price: 450, sale_price: null, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 200, is_featured: true, is_active: true, compatible_cars: ["Universal Fit"], rating: 4.6, review_count: 312, sold_count: 892 },
  { id: "8", name_en: "Car Battery 70Ah", name_ar: "بطارية سيارة 70 أمبير", slug: "car-battery-70ah", sku: "BAT-70", category_id: "5", description_en: "Maintenance-free car battery.", price: 2800, sale_price: 2500, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], quantity: 35, is_featured: true, is_active: true, compatible_cars: ["Most Sedan Cars"], rating: 4.8, review_count: 178, sold_count: 445 },
  { id: "9", name_en: "Backup Camera HD", name_ar: "كاميرا خلفية HD", slug: "backup-camera-hd", sku: "CAM-01", category_id: "5", description_en: "170° wide angle backup camera.", price: 650, sale_price: 550, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 45, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.4, review_count: 89, sold_count: 267 },
  
  // Oils & Filters
  { id: "10", name_en: "Engine Oil 5W-30 Synthetic", name_ar: "زيت محرك 5W-30 صناعي", slug: "engine-oil-5w30", sku: "OIL-5W30", category_id: "9", description_en: "Premium fully synthetic engine oil.", price: 320, sale_price: 280, images: ["https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600"], quantity: 500, is_featured: true, is_active: true, compatible_cars: ["All Petrol Engines"], rating: 4.9, review_count: 567, sold_count: 2134 },
  { id: "11", name_en: "Oil Filter Premium", name_ar: "فلتر زيت بريميوم", slug: "oil-filter-premium", sku: "OF-001", category_id: "9", description_en: "High-quality oil filter for extended engine life.", price: 85, sale_price: null, images: ["https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600"], quantity: 350, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.6, review_count: 234, sold_count: 1256 },
  { id: "12", name_en: "Transmission Fluid ATF", name_ar: "زيت فتيس أوتوماتيك", slug: "transmission-fluid-atf", sku: "ATF-001", category_id: "9", description_en: "Automatic transmission fluid.", price: 250, sale_price: null, images: ["https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600"], quantity: 180, is_featured: false, is_active: true, compatible_cars: ["All Automatic Cars"], rating: 4.7, review_count: 123, sold_count: 567 },
  
  // Tires & Rims
  { id: "13", name_en: "Sport Alloy Wheels 17\"", name_ar: "جنوط رياضية 17 بوصة", slug: "alloy-wheels-17", sku: "WHL-17", category_id: "7", description_en: "Lightweight sport alloy wheels set of 4.", price: 8500, sale_price: 7200, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 12, is_featured: true, is_active: true, compatible_cars: ["5x114.3 Bolt Pattern"], rating: 4.7, review_count: 45, sold_count: 78 },
  { id: "14", name_en: "Performance Tires 205/55R16", name_ar: "إطارات رياضية", slug: "performance-tires", sku: "TIRE-01", category_id: "7", description_en: "High-performance summer tires.", price: 1200, sale_price: null, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 60, is_featured: false, is_active: true, compatible_cars: ["Most Sedan Cars"], rating: 4.5, review_count: 89, sold_count: 234 },
  
  // Accessories & Tools
  { id: "15", name_en: "Dash Cam 4K GPS", name_ar: "كاميرا داش كام 4K", slug: "dash-cam-4k", sku: "CAM-4K", category_id: "10", description_en: "Ultra HD dash camera with GPS.", price: 1200, sale_price: 999, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 35, is_featured: true, is_active: true, compatible_cars: ["Universal"], rating: 4.8, review_count: 234, sold_count: 567 },
  { id: "16", name_en: "Leather Steering Cover", name_ar: "غطاء مقود جلد", slug: "steering-cover", sku: "SC-01", category_id: "10", description_en: "Premium leather steering wheel cover.", price: 250, sale_price: null, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 80, is_featured: false, is_active: true, compatible_cars: ["Universal 37-38cm"], rating: 4.4, review_count: 156, sold_count: 423 },
  { id: "17", name_en: "Car Phone Holder Magnetic", name_ar: "حامل موبايل مغناطيسي", slug: "phone-holder", sku: "PH-01", category_id: "10", description_en: "Strong magnetic phone mount.", price: 120, sale_price: 99, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 200, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.3, review_count: 89, sold_count: 567 },
  
  // Exhaust System
  { id: "18", name_en: "Performance Exhaust Muffler", name_ar: "شكمان رياضي", slug: "exhaust-muffler", sku: "EXH-01", category_id: "6", description_en: "Stainless steel performance exhaust.", price: 2500, sale_price: 2200, images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600"], quantity: 18, is_featured: true, is_active: true, compatible_cars: ["63mm Inlet Universal"], rating: 4.6, review_count: 67, sold_count: 145 },
  
  // Interior & Safety
  { id: "19", name_en: "Floor Mats 3D Premium", name_ar: "دواسات 3D فاخرة", slug: "floor-mats-3d", sku: "FM-3D", category_id: "12", description_en: "Custom fit 3D floor mats.", price: 850, sale_price: 750, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 45, is_featured: true, is_active: true, compatible_cars: ["Various Models"], rating: 4.7, review_count: 178, sold_count: 456 },
  { id: "20", name_en: "Seat Covers Leather Set", name_ar: "طقم أغطية مقاعد جلد", slug: "seat-covers", sku: "SC-SET", category_id: "12", description_en: "Premium leather seat covers full set.", price: 2200, sale_price: null, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 25, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 89, sold_count: 234 },
];

// ============== DEMO USERS ==============
export const mockUsers = {
  customer: {
    id: "user-1",
    email: "demo@autoparts.eg",
    name: "Ahmed Mohamed",
    phone: "+20 100 123 4567",
    role: "customer",
    avatar: null,
    is_verified: true,
    loyalty_points: 1250,
    created_at: "2024-01-15T10:00:00Z"
  },
  admin: {
    id: "admin-1",
    email: "admin@autoparts.eg",
    name: "Admin User",
    phone: "+20 100 999 8888",
    role: "admin",
    avatar: null,
    is_verified: true,
    created_at: "2023-01-01T10:00:00Z"
  }
};

// ============== ADDRESSES ==============
export const mockAddresses = [
  { id: "addr-1", user_id: "user-1", label: "Home", street: "15 El Tahrir Street", city: "Cairo", area: "Downtown", is_default: true },
  { id: "addr-2", user_id: "user-1", label: "Work", street: "Smart Village, Building B4", city: "Giza", area: "6th October", is_default: false },
];

// ============== ORDERS ==============
export const mockOrders = [
  { id: "ORD-2024-001", user_id: "user-1", status: "delivered", items: [{ product_id: "1", quantity: 1, price: 699 }, { product_id: "10", quantity: 2, price: 280 }], subtotal: 1259, total: 1259, payment_method: "visa", created_at: "2024-01-20T14:30:00Z", delivered_at: "2024-01-23T11:00:00Z" },
  { id: "ORD-2024-002", user_id: "user-1", status: "shipped", items: [{ product_id: "15", quantity: 1, price: 999 }], subtotal: 999, total: 999, payment_method: "cash", created_at: "2024-01-25T10:00:00Z" },
  { id: "ORD-2024-003", user_id: "user-1", status: "processing", items: [{ product_id: "4", quantity: 2, price: 180 }, { product_id: "11", quantity: 1, price: 85 }], subtotal: 445, total: 445, payment_method: "visa", created_at: "2024-01-28T16:30:00Z" },
  { id: "ORD-2024-004", user_id: "user-1", status: "pending", items: [{ product_id: "13", quantity: 1, price: 7200 }], subtotal: 7200, total: 7200, payment_method: "visa", created_at: "2024-01-30T09:00:00Z" },
];

// ============== REVIEWS ==============
export const mockReviews = [
  { id: "rev-1", product_id: "1", user_id: "user-1", user_name: "Ahmed M.", rating: 5, comment: "Excellent brake pads! Very smooth and quiet.", created_at: "2024-01-23T12:00:00Z", is_approved: true },
  { id: "rev-2", product_id: "10", user_id: "user-2", user_name: "Mohamed A.", rating: 5, comment: "Best oil I've used. Engine runs much smoother.", created_at: "2024-01-22T15:00:00Z", is_approved: true },
  { id: "rev-3", product_id: "7", user_id: "user-3", user_name: "Khaled S.", rating: 4, comment: "Great LED lights, easy installation.", created_at: "2024-01-20T10:00:00Z", is_approved: true },
];

// ============== PROMO CODES ==============
export const mockPromoCodes = [
  { id: "promo-1", code: "WELCOME20", type: "percentage", value: 20, min_order: 500, max_uses: 100, used_count: 45, is_active: true, expires_at: "2024-12-31" },
  { id: "promo-2", code: "SAVE50", type: "fixed", value: 50, min_order: 300, max_uses: 200, used_count: 123, is_active: true, expires_at: "2024-06-30" },
  { id: "promo-3", code: "BRAKES2FOR1", type: "bogo", value: 1, min_order: 0, max_uses: 50, used_count: 12, is_active: true, expires_at: "2024-03-31" },
];

// ============== NOTIFICATIONS ==============
export const mockNotifications = [
  { id: "notif-1", title: "Order Shipped! 📦", message: "Your order ORD-2024-002 is on its way!", type: "order", is_read: false, created_date: "2024-01-27T10:00:00Z" },
  { id: "notif-2", title: "Flash Sale! 🔥", message: "20% off all brake parts - Today only!", type: "promo", is_read: false, created_date: "2024-01-26T09:00:00Z" },
  { id: "notif-3", title: "Order Delivered ✓", message: "Your order ORD-2024-001 has been delivered.", type: "order", is_read: true, created_date: "2024-01-23T11:00:00Z" },
  { id: "notif-4", title: "Price Drop Alert 💰", message: "Dash Cam 4K GPS is now 17% off!", type: "promo", is_read: false, created_date: "2024-01-25T14:00:00Z" },
  { id: "notif-5", title: "New Arrival 🆕", message: "Check out the new Performance Exhaust systems!", type: "product", is_read: false, created_date: "2024-01-24T16:00:00Z" },
];

// ============== BLOG ARTICLES ==============
export const mockArticles = [
  // CAR CARE Category
  { 
    id: "art-1", 
    title_en: "Essential Car Maintenance Tips for Egyptian Weather", 
    slug: "car-maintenance-egyptian-weather", 
    excerpt_en: "Learn how to protect your car from the harsh Egyptian sun, dusty conditions, and extreme temperatures that can damage your vehicle.", 
    content_en: `# Essential Car Maintenance Tips for Egyptian Weather

Egypt's climate presents unique challenges for vehicle maintenance. From scorching summer temperatures exceeding 45°C to dusty desert conditions, your car needs special attention.

## Protecting Your Paint

The intense UV radiation in Egypt can quickly fade your car's paint. Here's how to protect it:

- **Regular waxing**: Apply quality car wax every 3-4 months
- **Use a car cover**: When parking outdoors for extended periods
- **Park in shade**: Whenever possible, utilize underground parking

## Cooling System Maintenance

Your car's cooling system works overtime in Egyptian weather:

1. Check coolant levels weekly during summer
2. Flush and replace coolant annually
3. Inspect radiator hoses for cracks
4. Clean the radiator fins from dust buildup

## Air Filter Care

Desert dust is your engine's enemy:

- Check air filter monthly
- Replace every 10,000 km in dusty areas
- Consider high-performance filters for better filtration

## Battery Protection

Extreme heat accelerates battery degradation:

- Test battery before summer
- Keep terminals clean
- Consider heat-resistant battery brands`, 
    featured_image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800", 
    category: "car-care", 
    author_name: "Ahmed Hassan", 
    reading_time: 8,
    views: 2456,
    is_published: true,
    is_featured: true,
    published_at: "2024-01-20",
    created_date: "2024-01-20"
  },
  { 
    id: "art-2", 
    title_en: "How to Properly Wash Your Car Like a Pro", 
    slug: "proper-car-wash-guide", 
    excerpt_en: "Master the art of car washing with our professional guide. Learn the two-bucket method, best products, and techniques to avoid scratches.", 
    content_en: `# How to Properly Wash Your Car Like a Pro

A proper car wash is more than just soap and water. Follow these professional techniques to keep your car looking showroom-fresh.

## The Two-Bucket Method

The key to scratch-free washing:

1. **Rinse bucket**: Fill with clean water for rinsing your mitt
2. **Wash bucket**: Fill with car shampoo solution
3. Always rinse mitt before dipping in soap

## Step-by-Step Process

### 1. Pre-Rinse
Start from top to bottom, removing loose dirt with a pressure washer or strong hose.

### 2. Wheels First
Wheels hold the most brake dust and grime. Use a dedicated wheel cleaner and brush.

### 3. Foam Application
Apply snow foam and let it dwell for 5 minutes to lift dirt.

### 4. Contact Wash
Using your wash mitt, work in straight lines (not circles) from top to bottom.

### 5. Rinse
Thoroughly rinse before the soap dries.

### 6. Drying
Use a microfiber drying towel - never let it air dry!`, 
    featured_image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800", 
    category: "car-care", 
    author_name: "Mohamed Nour", 
    reading_time: 6,
    views: 1823,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-18",
    created_date: "2024-01-18"
  },
  
  // DIY GUIDE Category
  { 
    id: "art-3", 
    title_en: "How to Change Your Brake Pads at Home", 
    slug: "diy-brake-pad-change", 
    excerpt_en: "Save money by learning to change your brake pads yourself. Complete step-by-step guide with safety tips and required tools.", 
    content_en: `# How to Change Your Brake Pads at Home

Changing brake pads is one of the most common DIY car repairs. With basic tools and this guide, you can do it yourself and save EGP 500-1000 in labor costs.

## Tools Required

- Jack and jack stands
- Lug wrench
- C-clamp or brake caliper tool
- Socket set
- Brake cleaner
- New brake pads
- Gloves and safety glasses

## Safety First!

⚠️ **Important**: Always work on a level surface and NEVER work under a car supported only by a jack.

## Step-by-Step Guide

### 1. Loosen Lug Nuts
Loosen (don't remove) the lug nuts while the car is on the ground.

### 2. Jack Up the Car
Raise the car and secure it on jack stands. Remove the wheel.

### 3. Remove Caliper
Remove the caliper bolts and slide the caliper off. Hang it with a wire - don't let it hang by the brake hose!

### 4. Remove Old Pads
Slide out the old brake pads and note their orientation.

### 5. Compress the Piston
Use a C-clamp to push the caliper piston back into its housing.

### 6. Install New Pads
Insert the new pads, reinstall the caliper, and torque the bolts.

### 7. Pump the Brakes
Before driving, pump the brake pedal several times until firm.`, 
    featured_image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800", 
    category: "diy-guide", 
    author_name: "Karim Mostafa", 
    reading_time: 12,
    views: 3567,
    is_published: true,
    is_featured: true,
    published_at: "2024-01-15",
    created_date: "2024-01-15"
  },
  { 
    id: "art-4", 
    title_en: "DIY Oil Change: Complete Guide", 
    slug: "diy-oil-change-guide", 
    excerpt_en: "Learn how to change your own engine oil and filter. Save money and ensure your engine stays healthy with proper maintenance.", 
    content_en: `# DIY Oil Change: Complete Guide

Regular oil changes are crucial for engine longevity. Here's how to do it yourself.

## What You'll Need

- Correct oil type and quantity (check manual)
- New oil filter
- Drain pan
- Funnel
- Socket wrench
- Jack and jack stands

## Steps

1. **Warm the engine**: Run for 5 minutes to thin the oil
2. **Jack up safely**: Secure with jack stands
3. **Locate drain plug**: Position drain pan underneath
4. **Remove plug**: Let oil drain completely (15 mins)
5. **Replace filter**: Apply thin oil film to new gasket
6. **Reinstall plug**: Torque to spec (usually 25-30 Nm)
7. **Add new oil**: Use funnel, add slowly
8. **Check level**: Wait 2 minutes, check dipstick
9. **Run and recheck**: Start engine, check for leaks

## Pro Tips

- Recycle old oil at auto shops
- Keep a maintenance log
- Check for leaks the next day`, 
    featured_image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=800", 
    category: "diy-guide", 
    author_name: "Omar Farouk", 
    reading_time: 10,
    views: 2891,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-12",
    created_date: "2024-01-12"
  },
  { 
    id: "art-5", 
    title_en: "Installing LED Headlights: A Beginner's Guide", 
    slug: "led-headlight-installation", 
    excerpt_en: "Upgrade your car's visibility with LED headlights. This guide covers everything from choosing the right bulbs to installation.", 
    content_en: `# Installing LED Headlights: A Beginner's Guide

LED headlights offer superior visibility and longer life. Here's how to upgrade your halogen bulbs to LEDs.

## Choosing the Right LED Bulbs

Check your vehicle's bulb type:
- H7, H11, H4 are most common
- Ensure proper fitment for your model
- Look for quality brands with good heat dissipation

## Installation Steps

1. **Turn off lights and engine**
2. **Access the bulb**: Open hood, locate headlight assembly
3. **Remove old bulb**: Twist and pull carefully
4. **Install LED**: Insert and secure in place
5. **Connect driver**: Route wiring away from heat sources
6. **Test before closing**: Ensure both low and high beams work
7. **Adjust aim**: LED may need headlight adjustment

## Common Issues

- **Flickering**: May need a canbus decoder
- **Error codes**: Some cars need resistors
- **Overheating**: Ensure driver has ventilation`, 
    featured_image: "https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=800", 
    category: "diy-guide", 
    author_name: "AutoParts Team", 
    reading_time: 7,
    views: 1567,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-08",
    created_date: "2024-01-08"
  },

  // BUYING GUIDE Category
  { 
    id: "art-6", 
    title_en: "How to Choose the Right Brake Pads for Your Car", 
    slug: "choose-right-brake-pads", 
    excerpt_en: "A comprehensive guide to selecting brake pads. Understand the differences between ceramic, semi-metallic, and organic pads.", 
    content_en: `# How to Choose the Right Brake Pads for Your Car

Brake pads are one of the most critical safety components. Here's how to choose the right ones.

## Types of Brake Pads

### 1. Ceramic Brake Pads
- **Pros**: Quiet, low dust, long-lasting
- **Cons**: More expensive, less cold-weather performance
- **Best for**: Daily drivers, city commuting

### 2. Semi-Metallic Pads
- **Pros**: Excellent stopping power, wide temperature range
- **Cons**: More dust, harder on rotors
- **Best for**: Performance driving, towing

### 3. Organic Pads
- **Pros**: Cheapest option, quiet
- **Cons**: Wear faster, more dust
- **Best for**: Light driving, budget-conscious

## Factors to Consider

1. **Driving style**: Aggressive? Go semi-metallic
2. **Climate**: Hot weather? Ceramic handles heat better
3. **Vehicle weight**: Heavier cars need stronger pads
4. **Budget**: Balance quality with affordability

## Our Recommendations

| Vehicle Type | Recommended Pad |
|--------------|-----------------|
| Compact sedan | Ceramic |
| SUV/Truck | Semi-metallic |
| Sports car | Performance semi-metallic |
| City commuter | Ceramic or organic |`, 
    featured_image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", 
    category: "buying-guide", 
    author_name: "AutoParts Team", 
    reading_time: 8,
    views: 2156,
    is_published: true,
    is_featured: true,
    published_at: "2024-01-22",
    created_date: "2024-01-22"
  },
  { 
    id: "art-7", 
    title_en: "5 Signs Your Car Battery Needs Replacement", 
    slug: "signs-battery-replacement", 
    excerpt_en: "Don't get stranded! Learn the warning signs that indicate your car battery is failing and when it's time for a replacement.", 
    content_en: `# 5 Signs Your Car Battery Needs Replacement

A dead battery is the #1 cause of roadside breakdowns. Know these warning signs before you're stranded.

## Sign 1: Slow Engine Crank

When you turn the key, the engine cranks slowly or struggles to start. This is the most obvious sign of a weak battery.

## Sign 2: Dashboard Warning Light

The battery light illuminates when there's a charging system problem. Don't ignore this warning!

## Sign 3: Swollen Battery Case

Heat causes battery cases to swell. If your battery looks bloated, it's time for a replacement.

## Sign 4: Old Age

Most batteries last 3-5 years. If yours is older, consider proactive replacement.

## Sign 5: Electrical Issues

- Dim headlights
- Slow power windows
- Weak horn sound
- Radio cutting out

## How to Test Your Battery

1. **Voltage test**: Should read 12.4-12.7V when off
2. **Load test**: Available at most auto shops, free
3. **Visual inspection**: Check for corrosion and damage

## Best Batteries for Egyptian Climate

Look for:
- Heat-resistant design
- High CCA (Cold Cranking Amps)
- Good warranty (24+ months)`, 
    featured_image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", 
    category: "buying-guide", 
    author_name: "Hassan Ali", 
    reading_time: 6,
    views: 3421,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-10",
    created_date: "2024-01-10"
  },
  { 
    id: "art-8", 
    title_en: "Best Dash Cams for Egyptian Roads: 2024 Buyer's Guide", 
    slug: "best-dash-cams-2024", 
    excerpt_en: "Protect yourself with video evidence. We review the best dash cams for Egyptian driving conditions and traffic.", 
    content_en: `# Best Dash Cams for Egyptian Roads: 2024 Buyer's Guide

With chaotic traffic and frequent accidents, a dash cam is essential in Egypt. Here's what to look for.

## Key Features for Egyptian Roads

1. **High temperature tolerance**: Must handle 60°C+ parked car temps
2. **Loop recording**: Continuous recording without manual management
3. **Parking mode**: Records when parked and detects impact
4. **Wide angle lens**: 140°+ to capture multiple lanes
5. **Night vision**: Essential for poorly lit roads

## Top Recommendations

### Budget Pick: 70mai Dash Cam
- 1080p recording
- Loop recording
- Good night vision
- Price: ~EGP 800

### Mid-Range: Viofo A119
- 4K resolution
- GPS logging
- Capacitor (heat-safe)
- Price: ~EGP 2,000

### Premium: BlackVue DR900X
- 4K front + rear
- Cloud connectivity
- Voice control
- Price: ~EGP 6,000

## Installation Tips

- Mount behind rearview mirror
- Route cable along headliner
- Use a hardwire kit for parking mode`, 
    featured_image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800", 
    category: "buying-guide", 
    author_name: "Youssef Kamal", 
    reading_time: 9,
    views: 1892,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-05",
    created_date: "2024-01-05"
  },

  // MAINTENANCE Category
  { 
    id: "art-9", 
    title_en: "Complete Car Maintenance Schedule by Mileage", 
    slug: "maintenance-schedule-mileage", 
    excerpt_en: "Keep your car running perfectly with this comprehensive maintenance schedule. Know exactly what service your car needs and when.", 
    content_en: `# Complete Car Maintenance Schedule by Mileage

Following a proper maintenance schedule extends your car's life and prevents costly repairs.

## Every 5,000 km or 3 Months

- ✓ Oil and filter change
- ✓ Tire rotation
- ✓ Check all fluid levels
- ✓ Inspect brakes visually
- ✓ Test lights and wipers

## Every 15,000 km or 12 Months

Everything above, plus:
- ✓ Replace air filter
- ✓ Replace cabin filter
- ✓ Inspect battery
- ✓ Check belts and hoses
- ✓ Align wheels if needed

## Every 50,000 km

- ✓ Transmission fluid change
- ✓ Replace spark plugs
- ✓ Brake fluid flush
- ✓ Coolant flush
- ✓ Power steering fluid

## Every 100,000 km

- ✓ Timing belt/chain inspection
- ✓ Water pump check
- ✓ Suspension inspection
- ✓ Major tune-up

## Keep Records!

Maintain a log of all services. This helps:
- Track maintenance history
- Increase resale value
- Identify patterns or issues`, 
    featured_image: "https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=800", 
    category: "maintenance", 
    author_name: "AutoParts Team", 
    reading_time: 7,
    views: 4567,
    is_published: true,
    is_featured: true,
    published_at: "2024-01-25",
    created_date: "2024-01-25"
  },
  { 
    id: "art-10", 
    title_en: "How to Check and Top Up Your Car Fluids", 
    slug: "check-car-fluids-guide", 
    excerpt_en: "Your car relies on various fluids to function. Learn how to check and maintain proper fluid levels for optimal performance.", 
    content_en: `# How to Check and Top Up Your Car Fluids

Regular fluid checks can prevent major engine damage. Here's a complete guide.

## 1. Engine Oil

**When to check**: Weekly, when engine is cold
**How to check**: 
1. Pull dipstick, wipe clean
2. Re-insert fully, then remove
3. Level should be between min/max marks

## 2. Coolant

**When to check**: Monthly, when engine is COLD
**Location**: Reservoir with min/max marks
⚠️ Never open when hot!

## 3. Brake Fluid

**When to check**: Monthly
**Location**: Clear reservoir near firewall
**Note**: Low level may indicate worn brake pads

## 4. Power Steering Fluid

**When to check**: Monthly
**Location**: Small reservoir with dipstick
**Tip**: Top up with correct specification only

## 5. Transmission Fluid

**When to check**: Monthly, engine running
**How**: Use transmission dipstick (if equipped)
**Color**: Should be red, not brown

## 6. Windshield Washer

**When to check**: Weekly
**Tip**: Use proper washer fluid, not water
**Bonus**: Add a water repellent for better visibility`, 
    featured_image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=800", 
    category: "maintenance", 
    author_name: "Ibrahim Nasser", 
    reading_time: 6,
    views: 2345,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-17",
    created_date: "2024-01-17"
  },
  { 
    id: "art-11", 
    title_en: "Understanding Warning Lights: What Each Symbol Means", 
    slug: "understanding-warning-lights", 
    excerpt_en: "Dashboard warning lights can be confusing. This guide explains what each common warning symbol means and what action to take.", 
    content_en: `# Understanding Warning Lights: What Each Symbol Means

Modern cars have numerous warning lights. Here's what the most common ones mean.

## Red Lights (STOP Immediately!)

### 🔴 Engine Temperature
**Meaning**: Engine is overheating
**Action**: Pull over immediately, turn off engine, call for help

### 🔴 Oil Pressure
**Meaning**: Low oil pressure - engine damage imminent
**Action**: Stop immediately, check oil level

### 🔴 Brake System
**Meaning**: Brake failure or low brake fluid
**Action**: Stop safely, do not continue driving

## Yellow/Amber Lights (Caution)

### 🟡 Check Engine
**Meaning**: Engine/emissions issue detected
**Action**: Schedule service soon, steady light = OK to drive

### 🟡 Battery
**Meaning**: Charging system problem
**Action**: Drive to nearest service center

### 🟡 ABS
**Meaning**: Anti-lock brake system fault
**Action**: Regular brakes still work, service soon

### 🟡 TPMS
**Meaning**: Tire pressure low
**Action**: Check and inflate tires

## Info Lights (Blue/Green)

### 🔵 High Beam
**Meaning**: High beams are on
**Action**: Informational only

### 🟢 Turn Signal
**Meaning**: Indicator is active
**Action**: Informational only`, 
    featured_image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800", 
    category: "maintenance", 
    author_name: "Tarek Mansour", 
    reading_time: 8,
    views: 3156,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-13",
    created_date: "2024-01-13"
  },

  // SEASONAL Category
  { 
    id: "art-12", 
    title_en: "Preparing Your Car for Egyptian Summer Heat", 
    slug: "summer-car-preparation", 
    excerpt_en: "Egyptian summers are brutal on cars. Follow this checklist to prepare your vehicle for temperatures exceeding 45°C.", 
    content_en: `# Preparing Your Car for Egyptian Summer Heat

Egyptian summers push cars to their limits. Prepare now to avoid breakdowns.

## Cooling System Check

1. **Flush coolant** if not done in past 2 years
2. **Check hoses** for cracks or soft spots
3. **Inspect radiator** for debris blocking airflow
4. **Test thermostat** operation
5. **Verify fan operation** with AC on

## Air Conditioning Service

- Recharge AC if not cooling properly
- Replace cabin filter for better airflow
- Clean evaporator if musty smell
- Check for refrigerant leaks

## Battery Preparation

Heat kills batteries faster than cold:
- Test battery capacity
- Clean terminals
- Consider heat-resistant replacement
- Park in shade when possible

## Tire Care

Hot asphalt increases tire stress:
- Check pressure when cold (morning)
- Inspect for cracks or bulges
- Verify adequate tread depth
- Consider UV-protecting tire dressing

## Interior Protection

- Use windshield sun shade
- Apply UV protectant to dashboard
- Tint windows (legally allowed percentage)
- Park with nose facing away from sun`, 
    featured_image: "https://images.unsplash.com/photo-1504151932400-72d4384f04b3?w=800", 
    category: "seasonal", 
    author_name: "AutoParts Team", 
    reading_time: 7,
    views: 2876,
    is_published: true,
    is_featured: true,
    published_at: "2024-01-28",
    created_date: "2024-01-28"
  },
  { 
    id: "art-13", 
    title_en: "Ramadan Road Trip Preparation Checklist", 
    slug: "ramadan-road-trip-checklist", 
    excerpt_en: "Planning to travel during Ramadan? Ensure your car is ready for long journeys with this comprehensive preparation guide.", 
    content_en: `# Ramadan Road Trip Preparation Checklist

Many families travel during Ramadan. Ensure a safe journey with proper preparation.

## One Week Before

### Essential Checks
- [ ] Oil change if due within next 3,000 km
- [ ] Check all fluid levels
- [ ] Inspect tires (pressure, tread, spare)
- [ ] Test all lights and signals
- [ ] Check wiper blades and washer fluid

### Safety Equipment
- [ ] First aid kit
- [ ] Reflective warning triangles
- [ ] Flashlight with fresh batteries
- [ ] Jumper cables or jump starter
- [ ] Basic tool kit

## Day Before

- [ ] Clean windshield inside and out
- [ ] Check AC operation
- [ ] Full fuel tank
- [ ] Phone charger and mount
- [ ] Download offline maps

## Packing Essentials

- Water bottles (especially for iftar)
- Snacks and dates for breaking fast
- Pillows for passengers
- Sunglasses
- Important documents

## Driving Tips

- **Start after Iftar**: Better focus and energy
- **Take breaks**: Every 2 hours minimum
- **Avoid hot hours**: Rest from 12-4 PM
- **Share driving**: If possible

## Emergency Numbers

Save these numbers:
- Road assistance: xxx
- Police: 122
- Ambulance: 123`, 
    featured_image: "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800", 
    category: "seasonal", 
    author_name: "Mahmoud Sharif", 
    reading_time: 6,
    views: 1567,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-03",
    created_date: "2024-01-03"
  },
  { 
    id: "art-14", 
    title_en: "Protecting Your Car During Sandstorms and Khamaseen", 
    slug: "sandstorm-car-protection", 
    excerpt_en: "Khamaseen season brings damaging sandstorms. Learn how to protect your car's paint, engine, and interior from sand damage.", 
    content_en: `# Protecting Your Car During Sandstorms and Khamaseen

The Khamaseen sandstorm season (March-May) can wreak havoc on your vehicle.

## Before the Storm

### Park Smart
- Find covered parking if possible
- Face car away from wind direction
- Close all windows and vents
- Set AC to recirculate mode

### Quick Protection
- Apply car cover if you have one
- Seal gaps with towels if desperate
- Cover exposed intake areas

## During the Storm

**DO NOT DRIVE** unless absolutely necessary.

If caught driving:
1. Pull over safely, away from traffic
2. Turn on hazard lights
3. Turn off headlights (can attract others)
4. Stay in car with windows closed
5. Wait for visibility to improve

## After the Storm

### Cleaning Order

1. **DO NOT wipe dry** - This scratches!
2. Rinse thoroughly with water first
3. Pre-wash with foam cannon
4. Gentle wash with two-bucket method
5. Check air filter immediately
6. Inspect AC cabin filter

### Engine Bay Check

- Look for sand in intake
- Check behind grille
- Clean radiator fins (carefully)
- Inspect air filter housing

### Long-term Care

- Consider paint protection film
- Ceramic coating helps
- Keep quality car cover handy
- Regular underbody washes`, 
    featured_image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800", 
    category: "seasonal", 
    author_name: "AutoParts Team", 
    reading_time: 8,
    views: 2134,
    is_published: true,
    is_featured: false,
    published_at: "2024-01-01",
    created_date: "2024-01-01"
  },
  { 
    id: "art-15", 
    title_en: "Winter Driving Tips for Upper Egypt Mountain Roads", 
    slug: "winter-driving-mountain-roads", 
    excerpt_en: "Traveling to Sinai or mountain areas? Here's how to handle cold weather, steep grades, and unique winter driving challenges.", 
    content_en: `# Winter Driving Tips for Upper Egypt Mountain Roads

While Egypt is warm, mountain areas like Sinai can get cold. Be prepared.

## Vehicle Preparation

### Before Mountain Trips
- Check battery capacity (cold reduces power)
- Verify antifreeze concentration
- Inspect tires for adequate tread
- Test heater and defroster
- Check brakes thoroughly

### Pack These Items
- Warm blankets
- Extra warm clothing
- Hot drinks in thermos
- Snacks
- Phone power bank

## Driving Techniques

### Steep Descents
- Use lower gears (2 or L)
- Don't ride the brakes continuously
- Allow brakes to cool periodically
- Maintain safe following distance

### Cold Mornings
- Warm up engine for 2-3 minutes
- Clear all fog from windows
- Check for ice on road
- Drive slowly until car normalizes

### Fog Conditions
- Use low beam headlights
- Fog lights if equipped
- Increase following distance significantly
- Use road markings as guide

## Emergency Preparedness

If stranded:
1. Stay with your vehicle
2. Run engine 10 min/hour for warmth
3. Keep exhaust clear of snow
4. Use hazard lights
5. Call for help immediately`, 
    featured_image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800", 
    category: "seasonal", 
    author_name: "Khaled Salem", 
    reading_time: 7,
    views: 987,
    is_published: true,
    is_featured: false,
    published_at: "2023-12-28",
    created_date: "2023-12-28"
  },
];

// ============== MAINTENANCE SCHEDULES ==============
export const mockMaintenanceSchedules = [
  { car_model: "Toyota Camry", year: "2020-2024", services: [
    { mileage: 5000, service: "Oil Change + Filter", products: ["10", "11"] },
    { mileage: 10000, service: "Brake Inspection", products: ["1"] },
    { mileage: 20000, service: "Air Filter + Spark Plugs", products: ["4", "6"] },
  ]},
  { car_model: "Honda Accord", year: "2018-2024", services: [
    { mileage: 5000, service: "Oil Change + Filter", products: ["10", "11"] },
    { mileage: 15000, service: "Brake Pads Check", products: ["1"] },
    { mileage: 30000, service: "Timing Belt", products: ["5"] },
  ]},
];

// ============== ADMIN ANALYTICS ==============
export const mockAnalytics = {
  todayRevenue: 15680,
  todayOrders: 23,
  newCustomers: 8,
  conversionRate: 3.4,
  salesTrend: [
    { date: "Mon", revenue: 12500 },
    { date: "Tue", revenue: 14200 },
    { date: "Wed", revenue: 11800 },
    { date: "Thu", revenue: 15680 },
    { date: "Fri", revenue: 18900 },
    { date: "Sat", revenue: 22100 },
    { date: "Sun", revenue: 16400 },
  ],
  topProducts: [
    { id: "10", name: "Engine Oil 5W-30", sales: 234, revenue: 65520 },
    { id: "1", name: "Ceramic Brake Pads", sales: 156, revenue: 109044 },
    { id: "7", name: "LED Headlights H7", sales: 145, revenue: 65250 },
  ],
  categoryBreakdown: [
    { name: "Oils & Filters", percentage: 35 },
    { name: "Brakes", percentage: 22 },
    { name: "Electrical", percentage: 18 },
    { name: "Accessories", percentage: 15 },
    { name: "Other", percentage: 10 },
  ],
};
