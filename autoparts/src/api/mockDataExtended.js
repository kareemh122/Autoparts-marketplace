// Extended Mock Data for Enterprise Demo - Part 2
// Adds: More products, customers, complaints, audit logs, FAQs, payment methods, vehicles

// ============== MORE PRODUCTS (Categories 3, 4, 6, 11, 13) ==============
export const moreProducts = [
  // Cooling & AC (Cat 3)
  { id: "21", name_en: "Radiator Aluminum Premium", name_ar: "رادياتير ألومنيوم", slug: "radiator-aluminum", sku: "RAD-001", category_id: "3", description_en: "High-efficiency aluminum radiator.", price: 1800, sale_price: 1599, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 15, is_featured: true, is_active: true, compatible_cars: ["Toyota Corolla 2015-2020"], rating: 4.7, review_count: 56, sold_count: 134 },
  { id: "22", name_en: "AC Compressor Universal", name_ar: "كمبروسر تكييف", slug: "ac-compressor", sku: "ACC-001", category_id: "3", description_en: "Universal fit AC compressor.", price: 3500, sale_price: null, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 8, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 34, sold_count: 89 },
  { id: "23", name_en: "Thermostat Housing Kit", name_ar: "ثرموستات", slug: "thermostat-kit", sku: "THS-001", category_id: "3", description_en: "Complete thermostat housing kit.", price: 450, sale_price: 399, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 45, is_featured: false, is_active: true, compatible_cars: ["Most Japanese Cars"], rating: 4.6, review_count: 78, sold_count: 234 },
  { id: "24", name_en: "Coolant Antifreeze 5L", name_ar: "مياه تبريد 5 لتر", slug: "coolant-5l", sku: "COL-001", category_id: "3", description_en: "Premium coolant antifreeze.", price: 180, sale_price: null, images: ["https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600"], quantity: 200, is_featured: false, is_active: true, compatible_cars: ["All Cars"], rating: 4.8, review_count: 156, sold_count: 567 },
  
  // Transmission (Cat 4)
  { id: "25", name_en: "Clutch Kit Complete", name_ar: "طقم دبرياج كامل", slug: "clutch-kit", sku: "CLT-001", category_id: "4", description_en: "Complete clutch kit with pressure plate.", price: 2800, sale_price: 2500, images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600"], quantity: 12, is_featured: true, is_active: true, compatible_cars: ["Hyundai Accent 2015-2020"], rating: 4.7, review_count: 45, sold_count: 112 },
  { id: "26", name_en: "CV Joint Inner", name_ar: "كوبلن داخلي", slug: "cv-joint-inner", sku: "CVJ-001", category_id: "4", description_en: "Inner CV joint assembly.", price: 650, sale_price: null, images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600"], quantity: 35, is_featured: false, is_active: true, compatible_cars: ["Toyota Corolla 2014-2019"], rating: 4.5, review_count: 67, sold_count: 189 },
  { id: "27", name_en: "Gearbox Mount", name_ar: "كاوتش فتيس", slug: "gearbox-mount", sku: "GBM-001", category_id: "4", description_en: "Heavy-duty gearbox mount.", price: 380, sale_price: 320, images: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600"], quantity: 55, is_featured: false, is_active: true, compatible_cars: ["Various Models"], rating: 4.4, review_count: 89, sold_count: 234 },
  
  // Exhaust (Cat 6)  
  { id: "28", name_en: "Catalytic Converter Universal", name_ar: "كتلايزر يونيفرسال", slug: "catalytic-converter", sku: "CAT-001", category_id: "6", description_en: "Universal catalytic converter.", price: 3200, sale_price: null, images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600"], quantity: 10, is_featured: true, is_active: true, compatible_cars: ["Universal 2.5 inch"], rating: 4.6, review_count: 34, sold_count: 78 },
  { id: "29", name_en: "Exhaust Tips Chrome", name_ar: "نهاية شكمان كروم", slug: "exhaust-tips", sku: "EXT-001", category_id: "6", description_en: "Chrome exhaust tips pair.", price: 450, sale_price: 380, images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600"], quantity: 40, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.3, review_count: 56, sold_count: 145 },
  
  // Fuel System (Cat 11)
  { id: "30", name_en: "Fuel Pump Electric", name_ar: "طرمبة بنزين كهربائية", slug: "fuel-pump", sku: "FPM-001", category_id: "11", description_en: "High-flow electric fuel pump.", price: 850, sale_price: 750, images: ["https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600"], quantity: 25, is_featured: true, is_active: true, compatible_cars: ["Toyota Camry 2012-2017"], rating: 4.7, review_count: 67, sold_count: 178 },
  { id: "31", name_en: "Fuel Injector Set 4pc", name_ar: "طقم رشاشات بنزين", slug: "fuel-injectors", sku: "FIN-001", category_id: "11", description_en: "4-piece fuel injector set.", price: 1200, sale_price: null, images: ["https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600"], quantity: 18, is_featured: false, is_active: true, compatible_cars: ["Honda Civic 2016-2021"], rating: 4.6, review_count: 45, sold_count: 112 },
  { id: "32", name_en: "Fuel Filter Premium", name_ar: "فلتر بنزين بريميوم", slug: "fuel-filter", sku: "FFL-001", category_id: "11", description_en: "Premium fuel filter.", price: 120, sale_price: 99, images: ["https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600"], quantity: 150, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 189, sold_count: 567 },
  
  // Performance (Cat 13)
  { id: "33", name_en: "Cold Air Intake System", name_ar: "سحب هواء بارد", slug: "cold-air-intake", sku: "CAI-001", category_id: "13", description_en: "Performance cold air intake.", price: 1800, sale_price: 1599, images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"], quantity: 15, is_featured: true, is_active: true, compatible_cars: ["Ford Mustang 2015-2020"], rating: 4.8, review_count: 78, sold_count: 145 },
  { id: "34", name_en: "Performance Headers", name_ar: "هيدرز رياضي", slug: "performance-headers", sku: "HDR-001", category_id: "13", description_en: "4-2-1 stainless steel headers.", price: 3500, sale_price: null, images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"], quantity: 8, is_featured: true, is_active: true, compatible_cars: ["Nissan 350Z/370Z"], rating: 4.7, review_count: 34, sold_count: 67 },
  { id: "35", name_en: "Strut Tower Brace", name_ar: "تقوية سقف المحرك", slug: "strut-brace", sku: "STB-001", category_id: "13", description_en: "Aluminum strut tower brace.", price: 650, sale_price: 550, images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"], quantity: 22, is_featured: false, is_active: true, compatible_cars: ["Honda Civic 2016+"], rating: 4.6, review_count: 56, sold_count: 134 },
  
  // More Brakes
  { id: "36", name_en: "Brake Caliper Red", name_ar: "سماكة فرامل أحمر", slug: "brake-caliper-red", sku: "BCR-001", category_id: "1", description_en: "High-performance brake caliper.", price: 2200, sale_price: 1899, images: ["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], quantity: 14, is_featured: true, is_active: true, compatible_cars: ["Universal"], rating: 4.8, review_count: 89, sold_count: 178 },
  { id: "37", name_en: "Brake Lines Stainless", name_ar: "خراطيم فرامل ستانلس", slug: "brake-lines", sku: "BRL-001", category_id: "1", description_en: "Stainless steel brake lines.", price: 550, sale_price: null, images: ["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"], quantity: 35, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 67, sold_count: 189 },
  
  // More Electrical
  { id: "38", name_en: "Alternator 90A", name_ar: "دينامو 90 أمبير", slug: "alternator-90a", sku: "ALT-001", category_id: "5", description_en: "90 Amp alternator rebuilt.", price: 1800, sale_price: 1599, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], quantity: 12, is_featured: false, is_active: true, compatible_cars: ["Toyota Various"], rating: 4.6, review_count: 45, sold_count: 112 },
  { id: "39", name_en: "Starter Motor", name_ar: "مارش سيارة", slug: "starter-motor", sku: "STM-001", category_id: "5", description_en: "Rebuilt starter motor.", price: 1200, sale_price: null, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"], quantity: 18, is_featured: false, is_active: true, compatible_cars: ["Honda Civic 2012+"], rating: 4.5, review_count: 56, sold_count: 145 },
  { id: "40", name_en: "Fog Lights LED Kit", name_ar: "لمبات شبورة LED", slug: "fog-lights-led", sku: "FGL-001", category_id: "5", description_en: "Yellow LED fog light kit.", price: 380, sale_price: 320, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 55, is_featured: false, is_active: true, compatible_cars: ["Universal H11"], rating: 4.4, review_count: 112, sold_count: 289 },
  
  // More Body
  { id: "41", name_en: "Side Mirrors Folding", name_ar: "مرايا جانبية كهربائية", slug: "side-mirrors", sku: "SMR-001", category_id: "8", description_en: "Electric folding side mirrors.", price: 1500, sale_price: 1299, images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?w=600"], quantity: 20, is_featured: true, is_active: true, compatible_cars: ["Toyota Camry 2018+"], rating: 4.7, review_count: 45, sold_count: 98 },
  { id: "42", name_en: "Windshield Front", name_ar: "زجاج أمامي", slug: "windshield-front", sku: "WND-001", category_id: "8", description_en: "OEM quality front windshield.", price: 2500, sale_price: null, images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?w=600"], quantity: 8, is_featured: false, is_active: true, compatible_cars: ["Toyota Corolla 2020+"], rating: 4.8, review_count: 23, sold_count: 56 },
  { id: "43", name_en: "Door Handle Chrome Set", name_ar: "طقم مقابض أبواب كروم", slug: "door-handles", sku: "DRH-001", category_id: "8", description_en: "Chrome door handle covers.", price: 350, sale_price: 299, images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?w=600"], quantity: 45, is_featured: false, is_active: true, compatible_cars: ["Universal 4-door"], rating: 4.3, review_count: 78, sold_count: 234 },
  
  // More Interior
  { id: "44", name_en: "Sunshade Windshield", name_ar: "شمسية زجاج أمامي", slug: "sunshade", sku: "SNS-001", category_id: "12", description_en: "Foldable windshield sunshade.", price: 85, sale_price: 69, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 150, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.2, review_count: 234, sold_count: 678 },
  { id: "45", name_en: "Car Perfume Vent Clip", name_ar: "معطر سيارة", slug: "car-perfume", sku: "PRF-001", category_id: "12", description_en: "Premium car air freshener.", price: 65, sale_price: null, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 200, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.4, review_count: 345, sold_count: 1234 },
  { id: "46", name_en: "Baby Car Seat", name_ar: "كرسي أطفال للسيارة", slug: "baby-seat", sku: "BBS-001", category_id: "12", description_en: "Safety certified baby car seat.", price: 2500, sale_price: 2199, images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"], quantity: 15, is_featured: true, is_active: true, compatible_cars: ["Universal"], rating: 4.9, review_count: 89, sold_count: 234 },
  
  // More Accessories
  { id: "47", name_en: "Jump Starter Power Bank", name_ar: "شاحن طوارئ", slug: "jump-starter", sku: "JPS-001", category_id: "10", description_en: "12V jump starter with power bank.", price: 850, sale_price: 699, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 35, is_featured: true, is_active: true, compatible_cars: ["All 12V"], rating: 4.7, review_count: 156, sold_count: 345 },
  { id: "48", name_en: "Tire Inflator Portable", name_ar: "كمبروسر هواء محمول", slug: "tire-inflator", sku: "TIF-001", category_id: "10", description_en: "Digital tire inflator 150 PSI.", price: 450, sale_price: 380, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 55, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.5, review_count: 189, sold_count: 456 },
  { id: "49", name_en: "Car Vacuum Cleaner", name_ar: "مكنسة سيارة", slug: "car-vacuum", sku: "VCM-001", category_id: "10", description_en: "Cordless car vacuum cleaner.", price: 380, sale_price: null, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 45, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.3, review_count: 134, sold_count: 389 },
  { id: "50", name_en: "Trunk Organizer", name_ar: "منظم شنطة سيارة", slug: "trunk-organizer", sku: "TRO-001", category_id: "10", description_en: "Foldable trunk organizer.", price: 250, sale_price: 199, images: ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600"], quantity: 80, is_featured: false, is_active: true, compatible_cars: ["Universal"], rating: 4.4, review_count: 178, sold_count: 456 },
  
  // More Tires
  { id: "51", name_en: "All Season Tires 185/65R15", name_ar: "إطارات 4 فصول", slug: "all-season-tires", sku: "AST-001", category_id: "7", description_en: "All season radial tires.", price: 850, sale_price: null, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 40, is_featured: false, is_active: true, compatible_cars: ["Compact Cars"], rating: 4.5, review_count: 123, sold_count: 345 },
  { id: "52", name_en: "Wheel Lug Nuts Set", name_ar: "طقم صواميل جنط", slug: "lug-nuts", sku: "LGN-001", category_id: "7", description_en: "20pc chrome lug nuts.", price: 180, sale_price: 150, images: ["https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600"], quantity: 100, is_featured: false, is_active: true, compatible_cars: ["Universal M12x1.5"], rating: 4.6, review_count: 89, sold_count: 456 },
];

// ============== CUSTOMER ACCOUNTS (for Admin) ==============
export const mockCustomers = [
  { id: "user-1", name: "Ahmed Mohamed", email: "demo@autoparts.eg", phone: "+20 100 123 4567", status: "active", orders_count: 12, total_spent: 15680, loyalty_points: 1250, created_at: "2024-01-15", last_order: "2024-01-30" },
  { id: "user-2", name: "Mohamed Ali", email: "mohamed.ali@gmail.com", phone: "+20 101 234 5678", status: "active", orders_count: 8, total_spent: 8920, loyalty_points: 890, created_at: "2024-01-10", last_order: "2024-01-28" },
  { id: "user-3", name: "Khaled Samir", email: "khaled.s@hotmail.com", phone: "+20 102 345 6789", status: "active", orders_count: 5, total_spent: 4560, loyalty_points: 456, created_at: "2024-01-05", last_order: "2024-01-25" },
  { id: "user-4", name: "Omar Hassan", email: "omar.h@yahoo.com", phone: "+20 103 456 7890", status: "inactive", orders_count: 2, total_spent: 1200, loyalty_points: 120, created_at: "2023-12-20", last_order: "2024-01-10" },
  { id: "user-5", name: "Youssef Kamal", email: "youssef.k@gmail.com", phone: "+20 104 567 8901", status: "banned", orders_count: 1, total_spent: 350, loyalty_points: 0, created_at: "2023-12-15", last_order: "2023-12-15", ban_reason: "Fraudulent payment attempt" },
  { id: "user-6", name: "Ibrahim Nour", email: "ibrahim.n@outlook.com", phone: "+20 105 678 9012", status: "active", orders_count: 15, total_spent: 22450, loyalty_points: 2245, created_at: "2023-11-01", last_order: "2024-01-29" },
  { id: "user-7", name: "Hassan Fathy", email: "hassan.f@gmail.com", phone: "+20 106 789 0123", status: "active", orders_count: 3, total_spent: 2890, loyalty_points: 289, created_at: "2024-01-20", last_order: "2024-01-27" },
  { id: "user-8", name: "Mahmoud Tarek", email: "mahmoud.t@gmail.com", phone: "+20 107 890 1234", status: "active", orders_count: 7, total_spent: 6780, loyalty_points: 678, created_at: "2023-12-01", last_order: "2024-01-26" },
];

// ============== PAYMENT METHODS ==============
export const mockPaymentMethods = [
  { id: "pm-1", user_id: "user-1", type: "visa", last_four: "4242", brand: "Visa", exp_month: 12, exp_year: 2026, is_default: true, holder_name: "Ahmed Mohamed" },
  { id: "pm-2", user_id: "user-1", type: "mastercard", last_four: "5555", brand: "Mastercard", exp_month: 8, exp_year: 2025, is_default: false, holder_name: "Ahmed M Mohamed" },
];

// ============== CUSTOMER VEHICLES ==============
export const mockVehicles = [
  { id: "veh-1", user_id: "user-1", make: "Toyota", model: "Camry", year: 2020, vin: "4T1B11HK5LU123456", license_plate: "ج ك م 1234", color: "Silver", mileage: 45000, is_primary: true },
  { id: "veh-2", user_id: "user-1", make: "Honda", model: "Civic", year: 2018, vin: "2HGFC2F59JH567890", license_plate: "س ص ع 5678", color: "Black", mileage: 78000, is_primary: false },
];

// ============== SUPPORT TICKETS / COMPLAINTS ==============
export const mockTickets = [
  { id: "TKT-001", user_id: "user-1", user_name: "Ahmed Mohamed", subject: "Order arrived damaged", category: "order_issue", priority: "high", status: "open", description: "My brake pads package was damaged during shipping. The box was torn and one pad is scratched.", created_at: "2024-01-29T10:30:00Z", updated_at: "2024-01-29T10:30:00Z", order_id: "ORD-2024-001" },
  { id: "TKT-002", user_id: "user-2", user_name: "Mohamed Ali", subject: "Wrong item received", category: "order_issue", priority: "high", status: "in_progress", description: "I ordered LED H7 bulbs but received H11. Please arrange exchange.", created_at: "2024-01-28T14:00:00Z", updated_at: "2024-01-29T09:00:00Z", order_id: "ORD-2024-015", assigned_to: "Support Team" },
  { id: "TKT-003", user_id: "user-3", user_name: "Khaled Samir", subject: "Refund not received", category: "payment", priority: "medium", status: "resolved", description: "I returned an item 10 days ago but haven't received my refund yet.", created_at: "2024-01-25T11:00:00Z", updated_at: "2024-01-27T16:00:00Z", resolution: "Refund processed successfully" },
  { id: "TKT-004", user_id: "user-6", user_name: "Ibrahim Nour", subject: "Product compatibility question", category: "product_inquiry", priority: "low", status: "resolved", description: "Will the timing belt kit TB-001 fit my 2019 Hyundai Elantra?", created_at: "2024-01-24T09:00:00Z", updated_at: "2024-01-24T11:00:00Z", resolution: "Yes, confirmed compatible" },
  { id: "TKT-005", user_id: "user-1", user_name: "Ahmed Mohamed", subject: "Delivery delay", category: "shipping", priority: "medium", status: "open", description: "My order ORD-2024-004 was supposed to arrive yesterday but tracking shows no update for 2 days.", created_at: "2024-01-30T08:00:00Z", updated_at: "2024-01-30T08:00:00Z", order_id: "ORD-2024-004" },
];

// ============== AUDIT LOGS ==============
export const mockAuditLogs = [
  { id: "log-1", action: "user_login", user_id: "admin-1", user_name: "Admin User", details: "Admin logged in", ip_address: "192.168.1.100", timestamp: "2024-01-30T08:00:00Z" },
  { id: "log-2", action: "order_status_change", user_id: "admin-1", user_name: "Admin User", details: "Order ORD-2024-003 status changed from 'pending' to 'processing'", ip_address: "192.168.1.100", timestamp: "2024-01-30T08:15:00Z", entity_type: "order", entity_id: "ORD-2024-003" },
  { id: "log-3", action: "product_update", user_id: "admin-1", user_name: "Admin User", details: "Product 'Ceramic Brake Pads' price updated from 850 to 699", ip_address: "192.168.1.100", timestamp: "2024-01-30T09:00:00Z", entity_type: "product", entity_id: "1" },
  { id: "log-4", action: "user_banned", user_id: "admin-1", user_name: "Admin User", details: "User 'Youssef Kamal' banned - Reason: Fraudulent payment attempt", ip_address: "192.168.1.100", timestamp: "2024-01-29T14:30:00Z", entity_type: "user", entity_id: "user-5" },
  { id: "log-5", action: "promo_created", user_id: "admin-1", user_name: "Admin User", details: "Promo code 'WELCOME20' created", ip_address: "192.168.1.100", timestamp: "2024-01-28T10:00:00Z", entity_type: "promo", entity_id: "promo-1" },
  { id: "log-6", action: "refund_processed", user_id: "admin-1", user_name: "Admin User", details: "Refund of EGP 999 processed for order ORD-2024-010", ip_address: "192.168.1.100", timestamp: "2024-01-27T16:00:00Z", entity_type: "order", entity_id: "ORD-2024-010" },
  { id: "log-7", action: "reward_gifted", user_id: "admin-1", user_name: "Admin User", details: "500 loyalty points gifted to user 'Ibrahim Nour'", ip_address: "192.168.1.100", timestamp: "2024-01-26T11:00:00Z", entity_type: "user", entity_id: "user-6" },
  { id: "log-8", action: "inventory_alert", user_id: "system", user_name: "System", details: "Low stock alert: 'Performance Shock Absorbers' - Only 18 remaining", ip_address: null, timestamp: "2024-01-30T07:00:00Z", entity_type: "product", entity_id: "2" },
  { id: "log-9", action: "user_login", user_id: "user-1", user_name: "Ahmed Mohamed", details: "Customer login", ip_address: "197.32.45.123", timestamp: "2024-01-30T09:30:00Z" },
  { id: "log-10", action: "order_placed", user_id: "user-1", user_name: "Ahmed Mohamed", details: "New order ORD-2024-004 placed - Total: EGP 7,200", ip_address: "197.32.45.123", timestamp: "2024-01-30T09:00:00Z", entity_type: "order", entity_id: "ORD-2024-004" },
];

// ============== FAQ DATA ==============
export const mockFAQs = [
  { id: "faq-1", category: "Orders", question: "How can I track my order?", answer: "You can track your order by logging into your account and visiting the Orders section. Each order has a tracking number that you can use to monitor delivery status.", sort_order: 1 },
  { id: "faq-2", category: "Orders", question: "What is your return policy?", answer: "We offer a 14-day return policy for unused items in original packaging. Defective items can be returned within 30 days. Refunds are processed within 5-7 business days.", sort_order: 2 },
  { id: "faq-3", category: "Orders", question: "Can I cancel my order?", answer: "Orders can be cancelled within 1 hour of placement. After that, if the order hasn't shipped, please contact support. Once shipped, you'll need to initiate a return.", sort_order: 3 },
  { id: "faq-4", category: "Shipping", question: "How long does delivery take?", answer: "Cairo/Giza: 1-2 business days. Alexandria: 2-3 days. Other cities: 3-5 business days. Express delivery available for Cairo at extra cost.", sort_order: 4 },
  { id: "faq-5", category: "Shipping", question: "Do you offer free shipping?", answer: "Yes! Free shipping on all orders over EGP 500. Orders under EGP 500 have a flat shipping rate of EGP 30.", sort_order: 5 },
  { id: "faq-6", category: "Shipping", question: "Do you ship to Upper Egypt?", answer: "Yes, we deliver to all governorates in Egypt. Delivery to Upper Egypt typically takes 4-6 business days.", sort_order: 6 },
  { id: "faq-7", category: "Payments", question: "What payment methods do you accept?", answer: "We accept Visa, Mastercard, Cash on Delivery (with 25% advance), and bank transfer. Installment plans available for orders over EGP 1,000.", sort_order: 7 },
  { id: "faq-8", category: "Payments", question: "Is it safe to use my credit card?", answer: "Absolutely! All payments are processed through Paymob, a PCI-DSS compliant payment gateway. We never store your full card details.", sort_order: 8 },
  { id: "faq-9", category: "Products", question: "How do I know if a part fits my car?", answer: "Each product page lists compatible vehicles. Use our vehicle selector or chat with our AI assistant for compatibility help.", sort_order: 9 },
  { id: "faq-10", category: "Products", question: "Are these genuine/OEM parts?", answer: "We sell both OEM and high-quality aftermarket parts. Each listing clearly indicates whether it's OEM, OEM-equivalent, or aftermarket.", sort_order: 10 },
  { id: "faq-11", category: "Account", question: "How do loyalty points work?", answer: "Earn 1 point per EGP 10 spent. Redeem points for discounts: 100 points = EGP 10 off. Points expire after 12 months of inactivity.", sort_order: 11 },
  { id: "faq-12", category: "Account", question: "How do I reset my password?", answer: "Click 'Forgot Password' on the login page. Enter your email and we'll send a reset link valid for 24 hours.", sort_order: 12 },
];

// ============== LOYALTY HISTORY ==============
export const mockLoyaltyHistory = [
  { id: "lh-1", user_id: "user-1", type: "earned", points: 126, description: "Order ORD-2024-001 completed", order_id: "ORD-2024-001", created_at: "2024-01-23T11:00:00Z" },
  { id: "lh-2", user_id: "user-1", type: "earned", points: 100, description: "Order ORD-2024-002 completed", order_id: "ORD-2024-002", created_at: "2024-01-27T14:00:00Z" },
  { id: "lh-3", user_id: "user-1", type: "redeemed", points: -200, description: "Redeemed for EGP 20 discount", order_id: "ORD-2024-003", created_at: "2024-01-28T16:30:00Z" },
  { id: "lh-4", user_id: "user-1", type: "bonus", points: 500, description: "Welcome bonus", order_id: null, created_at: "2024-01-15T10:00:00Z" },
  { id: "lh-5", user_id: "user-1", type: "earned", points: 720, description: "Order ORD-2024-004 placed", order_id: "ORD-2024-004", created_at: "2024-01-30T09:00:00Z" },
];

// ============== USER SETTINGS ==============
export const mockUserSettings = {
  "user-1": {
    notifications: {
      email_orders: true,
      email_promotions: true,
      sms_orders: true,
      sms_promotions: false,
      push_enabled: true,
    },
    preferences: {
      language: "en",
      currency: "EGP",
      theme: "light",
    },
    privacy: {
      show_reviews: true,
      allow_recommendations: true,
    }
  }
};

// ============== MORE ADDRESSES ==============
export const moreAddresses = [
  { id: "addr-3", user_id: "user-1", label: "Parents", street: "25 El Nasr Road, Apt 12", city: "Cairo", area: "Nasr City", is_default: false },
];
