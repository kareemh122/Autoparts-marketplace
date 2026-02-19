# 🚗 AUTOPARTS MARKETPLACE - Premium Enterprise Ecosystem

## Project Overview

AutoParts Marketplace is a comprehensive, intelligent, and future-proof automotive e-commerce platform designed to dominate the Egyptian car accessories market. The platform combines AI-powered intelligence, automated customer support, educational content systems, advanced notifications, enterprise-grade security, and performance optimization.

### Technology Stack

- **Backend**: Laravel REST API (PHP 8.2+)
- **Admin Panel**: Laravel Filament Dashboard
- **Customer Frontend**: React + Tailwind CSS (Next.js/Vite)
- **Database**: MySQL 8.0
- **Payment Gateway**: Paymob (Visa/Cash)
- **SMS Provider**: Third-party SMS API (TBD)
- **WhatsApp**: Meta Business API
- **CDN**: Cloudflare (Recommended)
- **Hosting**: Client-provided server

### Design Philosophy

Premium, modern e-commerce design with automotive branding. Color palette includes professional blues, grays, and accent orange/gold. Focus on conversion optimization, trust indicators, and seamless user experience across all devices.

---

## 🚨 SPECIAL INSTRUCTIONS FOR AGENTS

> **IMPORTANT**: Any agent working on this project MUST read and follow these special instructions before proceeding with any task. Before starting with any task/subtask, always involve the client in the loop—ask which path to take or which task to work on. Do not modify any existing logic or code without asking first. After completing anything, update this file. Let the client test each change and confirm it.

### Development Guidelines

- [ ] **Always prioritize mobile-first responsive design**
- [ ] **Follow the established color palette strictly** (Primary Blue #1e40af, Dark Gray #374151, Accent Orange #f59e0b)
- [ ] **Use consistent naming conventions**: kebab-case for files, camelCase for variables, PascalCase for components
- [ ] **Implement proper error handling and user feedback** for all user interactions
- [ ] **Ensure accessibility compliance** (WCAG 2.1 AA standards) in all implementations
- [ ] **Support bilingual content** (Arabic RTL and English LTR) in all UI implementations

### Code Quality Standards

- [ ] **Write clean, documented code** with meaningful comments
- [ ] **Follow Laravel and React best practices** for their respective parts
- [ ] **Implement proper validation** on both frontend and backend
- [ ] **Use TypeScript** for React components when possible
- [ ] **Write unit tests** for critical functionality
- [ ] **Follow PSR-12 coding standards** for PHP code

### Project-Specific Rules

- [ ] **25% deposit requirement** must be enforced on all orders
- [ ] **Order status workflow**: Pending → Processing → Shipped → Delivered
- [ ] **Product categories**: 13+ automotive categories must be supported
- [ ] **Multi-admin support**: 5 role types (Super Admin, Order Manager, Product Manager, Marketing, Reports)
- [ ] **Promo code types**: Percentage, Fixed Amount, BOGO (Buy X Get Y)
- [ ] **Review moderation**: Admin approval required before publishing

### API Development Rules

- [ ] **All API endpoints** must include proper authentication and authorization
- [ ] **Rate limiting** must be implemented on all public endpoints
- [ ] **Input validation** must be comprehensive with clear error messages
- [ ] **Use Laravel Resources** for consistent API responses
- [ ] **Implement proper CORS** configuration for React frontends
- [ ] **API versioning** starting with `/api/v1/`

### UI/UX Requirements

- [ ] **Consistent spacing** using 8px base unit system
- [ ] **Loading states** must be implemented for all async operations
- [ ] **Empty states** with helpful messaging and call-to-actions
- [ ] **Confirmation dialogs** for destructive actions
- [ ] **Toast notifications** for user feedback (success, error, warning)
- [ ] **Skeleton loaders** for content loading states
- [ ] **Optimistic updates** for better perceived performance

### Security Priorities

- [ ] **Never store sensitive data** in localStorage or sessionStorage
- [ ] **Implement CSRF protection** on all forms
- [ ] **Sanitize all user inputs** to prevent XSS attacks
- [ ] **Use HTTPS** for all communications in production
- [ ] **Implement proper file upload security** with type and size validation
- [ ] **Two-factor authentication** for admin panel access
- [ ] **Rate limiting** on login attempts
- [ ] **SQL injection prevention** through parameterized queries
- [ ] **Session security** with secure cookie settings

### Performance Requirements

- [ ] **Lazy load images** and non-critical components
- [ ] **Implement caching strategies** for frequently accessed data
- [ ] **Optimize bundle sizes** and minimize unnecessary dependencies
- [ ] **Use database indexing** for frequently queried fields
- [ ] **Implement pagination** for large data sets (10-20 items/page)
- [ ] **Image compression** and WebP format support
- [ ] **CDN-ready** asset management
- [ ] **Target sub-3 second** initial page load

### Documentation Standards

- [ ] **Update API documentation** whenever endpoints change
- [ ] **Document component props** and usage examples
- [ ] **Maintain changelog** for major features and bug fixes
- [ ] **Create user guides** for complex features
- [ ] **Update this instructions file** when adding new requirements

---

## 🎯 CURRENT DEVELOPMENT PHASE

### Phase 1: Foundation & Core Platform - ⏳ **PENDING**

> **STATUS**: Ready to begin development. Investment: 120,000 EGP

- [ ] **1.1** Initialize Laravel project with proper folder structure
- [ ] **1.2** Initialize React project for Customer interface
- [ ] **1.3** Configure Tailwind CSS with design system
- [ ] **1.4** Set up MySQL database with initial migrations
- [ ] **1.5** Configure Paymob payment integration
- [ ] **1.6** Implement user authentication system
- [ ] **1.7** Build product catalog and categories
- [ ] **1.8** Create shopping cart and checkout flow
- [ ] **1.9** Develop admin dashboard with Filament
- [ ] **1.10** Implement order management system

### Phase 2: AI Intelligence & Automation - ⏳ **PENDING**

> **STATUS**: Starts after Phase 1. Investment: 35,000 EGP

- [ ] **2.1** Implement AI-powered chatbot
- [ ] **2.2** Build product recommendation engine
- [ ] **2.3** Create abandoned cart recovery system
- [ ] **2.4** Develop conversion optimization features
- [ ] **2.5** Add AI analytics dashboard

### Phase 3: Content & Education System - ⏳ **PENDING**

> **STATUS**: Starts after Phase 2. Investment: 20,000 EGP

- [ ] **3.1** Build car maintenance schedule system
- [ ] **3.2** Create educational content hub
- [ ] **3.3** Implement SEO foundation
- [ ] **3.4** Add mileage tracking features

### Phase 4: Multi-Channel Notifications - ⏳ **PENDING**

> **STATUS**: Starts after Phase 3. Investment: 15,000 EGP

- [ ] **4.1** Integrate SMS notification system
- [ ] **4.2** Implement WhatsApp Business API
- [ ] **4.3** Build advanced push notification system

### Phase 5: Security, Performance & Audit - ⏳ **PENDING**

> **STATUS**: Final phase. Investment: 10,000 EGP

- [ ] **5.1** Implement advanced security hardening
- [ ] **5.2** Performance optimization and caching
- [ ] **5.3** Build comprehensive audit logging

---

## 📋 PROJECT IMPLEMENTATION CHECKLIST

### Phase 1: Foundation & Core Platform (Weeks 1-9)

#### 1.1 Backend Development (Laravel)

##### Project Setup
- [ ] **1.1.1** Create Laravel 11.x project
- [ ] **1.1.2** Configure environment variables (.env)
- [ ] **1.1.3** Set up Laravel Sanctum for API authentication
- [ ] **1.1.4** Configure database connection (MySQL 8.0)
- [ ] **1.1.5** Set up Laravel Telescope for debugging (dev only)
- [ ] **1.1.6** Configure Laravel Horizon for queue management
- [ ] **1.1.7** Set up email services (SMTP configuration)
- [ ] **1.1.8** Configure file storage (local/S3)

##### Database Migrations
- [ ] **1.1.9** Users table (customers, admins with roles)
- [ ] **1.1.10** User profiles table (extended information)
- [ ] **1.1.11** User addresses table (multiple addresses per user)
- [ ] **1.1.12** Categories table (parent-child hierarchy)
- [ ] **1.1.13** Products table (with all attributes)
- [ ] **1.1.14** Product images table (multiple per product)
- [ ] **1.1.15** Product variants table (if applicable)
- [ ] **1.1.16** Shopping carts table
- [ ] **1.1.17** Cart items table
- [ ] **1.1.18** Orders table (with status tracking)
- [ ] **1.1.19** Order items table
- [ ] **1.1.20** Payment transactions table
- [ ] **1.1.21** Promo codes table (percentage, fixed, BOGO)
- [ ] **1.1.22** Product reviews table (with photo support)
- [ ] **1.1.23** Wishlist table
- [ ] **1.1.24** Admin roles and permissions tables
- [ ] **1.1.25** Notification logs table
- [ ] **1.1.26** Activity logs table (audit)

##### API Development
- [ ] **1.1.27** Authentication endpoints (register, login, logout, forgot-password)
- [ ] **1.1.28** User profile endpoints (view, update, change-password)
- [ ] **1.1.29** Address management endpoints (CRUD)
- [ ] **1.1.30** Categories endpoints (list, tree structure)
- [ ] **1.1.31** Products endpoints (list, search, filter, detail)
- [ ] **1.1.32** Cart endpoints (add, update, remove, clear)
- [ ] **1.1.33** Checkout endpoints (create order, apply promo)
- [ ] **1.1.34** Orders endpoints (list, detail, cancel)
- [ ] **1.1.35** Payment endpoints (Paymob integration)
- [ ] **1.1.36** Reviews endpoints (create, list)
- [ ] **1.1.37** Wishlist endpoints (add, remove, list)
- [ ] **1.1.38** Notifications endpoints (list, mark read)

##### Admin Panel (Filament)
- [ ] **1.1.39** Install and configure Laravel Filament
- [ ] **1.1.40** Create admin user seeder with roles
- [ ] **1.1.41** Dashboard with key metrics
- [ ] **1.1.42** Products resource (CRUD with image upload)
- [ ] **1.1.43** Categories resource
- [ ] **1.1.44** Orders resource (status management)
- [ ] **1.1.45** Customers resource
- [ ] **1.1.46** Promo codes resource
- [ ] **1.1.47** Reviews resource (moderation)
- [ ] **1.1.48** Settings resource
- [ ] **1.1.49** Report generation (PDF/Excel)

#### 1.2 Frontend Development (React)

##### Project Setup
- [ ] **1.2.1** Initialize React project (Vite/Next.js)
- [ ] **1.2.2** Configure TypeScript
- [ ] **1.2.3** Set up Tailwind CSS with design tokens
- [ ] **1.2.4** Configure React Router
- [ ] **1.2.5** Set up Axios for API calls
- [ ] **1.2.6** Create authentication context
- [ ] **1.2.7** Set up i18n for Arabic/English

##### Core Pages
- [ ] **1.2.8** Home page with hero, categories, featured products
- [ ] **1.2.9** Category listing page with filters
- [ ] **1.2.10** Product detail page
- [ ] **1.2.11** Search results page
- [ ] **1.2.12** Shopping cart page
- [ ] **1.2.13** Checkout page (multi-step)
- [ ] **1.2.14** Order confirmation page
- [ ] **1.2.15** User login page
- [ ] **1.2.16** User registration page
- [ ] **1.2.17** Forgot password page

##### Customer Dashboard
- [ ] **1.2.18** Dashboard overview
- [ ] **1.2.19** My orders page
- [ ] **1.2.20** Order detail page with tracking
- [ ] **1.2.21** My addresses page
- [ ] **1.2.22** Profile settings page
- [ ] **1.2.23** Change password page
- [ ] **1.2.24** Wishlist page
- [ ] **1.2.25** My reviews page

##### Components
- [ ] **1.2.26** Header with navigation and cart
- [ ] **1.2.27** Footer with links
- [ ] **1.2.28** Product card component
- [ ] **1.2.29** Category card component
- [ ] **1.2.30** Cart item component
- [ ] **1.2.31** Order status timeline
- [ ] **1.2.32** Review component
- [ ] **1.2.33** Star rating component
- [ ] **1.2.34** Address card component
- [ ] **1.2.35** Notification bell component
- [ ] **1.2.36** Language switcher (AR/EN)
- [ ] **1.2.37** Search bar with suggestions

---

### Phase 2: AI Intelligence & Automation (Weeks 10-13)

#### 2.1 AI-Powered Customer Chatbot

##### Chatbot Core
- [ ] **2.1.1** Integrate chatbot framework (Dialogflow/custom)
- [ ] **2.1.2** Create chat widget component
- [ ] **2.1.3** Implement conversation flow engine
- [ ] **2.1.4** Build training data for automotive queries

##### Chatbot Capabilities
- [ ] **2.1.5** Product guidance ("I need brake pads for Toyota Camry")
- [ ] **2.1.6** Compatibility checking ("Will this fit my 2020 Corolla?")
- [ ] **2.1.7** Order status inquiries ("Where is my order?")
- [ ] **2.1.8** FAQ handling (returns, shipping, payments)
- [ ] **2.1.9** Return/refund policy explanations
- [ ] **2.1.10** Store hours and contact information
- [ ] **2.1.11** Product availability/stock checking
- [ ] **2.1.12** Smart escalation to human support

##### Chatbot Admin
- [ ] **2.1.13** Chat transcript viewing
- [ ] **2.1.14** Response training interface
- [ ] **2.1.15** Escalation handling dashboard
- [ ] **2.1.16** Performance analytics (resolution rate, satisfaction)

#### 2.2 Intelligent Product Recommendations

##### Recommendation Engine
- [ ] **2.2.1** Build recommendation algorithm
- [ ] **2.2.2** "Customers Also Bought" implementation
- [ ] **2.2.3** Browsing history-based suggestions
- [ ] **2.2.4** Category affinity matching
- [ ] **2.2.5** Complementary products ("You'll also need...")
- [ ] **2.2.6** Upsell suggestions (premium alternatives)
- [ ] **2.2.7** Cross-sell bundles (save when buying together)
- [ ] **2.2.8** Recently viewed products widget

##### Recommendation Placement
- [ ] **2.2.9** Home page product sections
- [ ] **2.2.10** Product detail page recommendations
- [ ] **2.2.11** Cart page cross-sells
- [ ] **2.2.12** Post-purchase email recommendations
- [ ] **2.2.13** Admin recommendation controls

#### 2.3 Abandoned Cart Recovery

##### Cart Recovery System
- [ ] **2.3.1** Track abandoned carts (database)
- [ ] **2.3.2** Define abandonment triggers (time-based)
- [ ] **2.3.3** Email template for cart recovery
- [ ] **2.3.4** SMS template for cart recovery
- [ ] **2.3.5** Scheduled job for recovery emails (1hr, 24hr, 72hr)
- [ ] **2.3.6** Personalized discount in recovery messages
- [ ] **2.3.7** One-click cart restoration link
- [ ] **2.3.8** Recovery analytics dashboard

#### 2.4 Conversion Optimization Features

##### Urgency & Scarcity
- [ ] **2.4.1** Low stock indicator ("Only 3 left!")
- [ ] **2.4.2** Flash sale countdown timer
- [ ] **2.4.3** Limited time offer badges
- [ ] **2.4.4** Social proof popup ("Ahmed just purchased...")
- [ ] **2.4.5** Exit intent popup with special offer
- [ ] **2.4.6** Stock scarcity alerts on product pages

##### Conversion Tracking
- [ ] **2.4.7** Funnel tracking (view → cart → checkout → purchase)
- [ ] **2.4.8** Conversion rate by category/product
- [ ] **2.4.9** Revenue attribution tracking
- [ ] **2.4.10** A/B test framework setup

---

### Phase 3: Content & Education System (Weeks 14-16)

#### 3.1 Car Maintenance Schedules

##### Maintenance Database
- [ ] **3.1.1** Create car models database (Toyota, Honda, Hyundai, Kia, etc.)
- [ ] **3.1.2** Build service intervals data (oil change, brake check, etc.)
- [ ] **3.1.3** Link parts to maintenance services
- [ ] **3.1.4** Mileage-based recommendations system
- [ ] **3.1.5** Maintenance schedule cards (visual display)
- [ ] **3.1.6** PDF download functionality for schedules

##### User Features
- [ ] **3.1.7** "My Car" vehicle profile for customers
- [ ] **3.1.8** Mileage tracking input
- [ ] **3.1.9** Service reminder email automation
- [ ] **3.1.10** Personalized maintenance notifications
- [ ] **3.1.11** Direct links to relevant products from schedules

##### Admin Features
- [ ] **3.1.12** Car model management interface
- [ ] **3.1.13** Service interval configuration
- [ ] **3.1.14** Parts-to-service mapping tool

#### 3.2 Educational Content Hub

##### Content Types
- [ ] **3.2.1** Car care tips articles
- [ ] **3.2.2** DIY installation guides
- [ ] **3.2.3** Product comparison articles
- [ ] **3.2.4** Buying guides by category
- [ ] **3.2.5** Seasonal maintenance tips (summer/winter)
- [ ] **3.2.6** Video tutorial embedding

##### Content Management
- [ ] **3.2.7** Rich text editor for articles
- [ ] **3.2.8** Article categories and tags
- [ ] **3.2.9** Featured articles management
- [ ] **3.2.10** Related products linking in articles
- [ ] **3.2.11** Article publishing workflow

##### Content Display
- [ ] **3.2.12** Blog/articles listing page
- [ ] **3.2.13** Article detail page
- [ ] **3.2.14** Related articles sidebar
- [ ] **3.2.15** Article search functionality
- [ ] **3.2.16** Social sharing buttons

#### 3.3 SEO Foundation

##### Technical SEO
- [ ] **3.3.1** Meta title and description management
- [ ] **3.3.2** Clean, SEO-friendly URLs (/category/product-name)
- [ ] **3.3.3** Automatic sitemap.xml generation
- [ ] **3.3.4** Robots.txt configuration
- [ ] **3.3.5** Schema.org markup for products
- [ ] **3.3.6** Schema markup for reviews (star ratings)
- [ ] **3.3.7** Breadcrumb schema markup
- [ ] **3.3.8** Image alt tag management
- [ ] **3.3.9** Canonical URL handling
- [ ] **3.3.10** Open Graph and Twitter card meta tags

##### SEO Admin Tools
- [ ] **3.3.11** SEO fields for products (title, description)
- [ ] **3.3.12** SEO fields for categories
- [ ] **3.3.13** SEO fields for articles
- [ ] **3.3.14** 301 redirect management
- [ ] **3.3.15** Broken link checker (basic)

---

### Phase 4: Multi-Channel Notifications (Weeks 17-18)

#### 4.1 SMS Notification System

##### SMS Integration
- [ ] **4.1.1** Integrate SMS provider API (e.g., Twilio, Vonage, local provider)
- [ ] **4.1.2** SMS template management system
- [ ] **4.1.3** Phone number validation and formatting
- [ ] **4.1.4** SMS delivery status tracking
- [ ] **4.1.5** Opt-out/unsubscribe handling

##### SMS Triggers
- [ ] **4.1.6** Order placed confirmation
- [ ] **4.1.7** Order approved notification
- [ ] **4.1.8** Order shipped with tracking
- [ ] **4.1.9** Order delivered confirmation
- [ ] **4.1.10** Abandoned cart reminder
- [ ] **4.1.11** Flash sale/promo alerts
- [ ] **4.1.12** Back-in-stock notifications
- [ ] **4.1.13** OTP for password reset

##### SMS Admin
- [ ] **4.1.14** SMS template editor
- [ ] **4.1.15** SMS campaign creation
- [ ] **4.1.16** SMS delivery reports
- [ ] **4.1.17** SMS cost tracking

#### 4.2 WhatsApp Business Integration

##### WhatsApp Setup
- [ ] **4.2.1** Register WhatsApp Business API account
- [ ] **4.2.2** Configure webhook endpoints
- [ ] **4.2.3** Message template approval (Meta)
- [ ] **4.2.4** Quick reply button configuration

##### WhatsApp Features
- [ ] **4.2.5** Order confirmation with rich media
- [ ] **4.2.6** Shipping status updates
- [ ] **4.2.7** Delivery confirmation with order summary
- [ ] **4.2.8** Quick support channel
- [ ] **4.2.9** Product catalogs in messages
- [ ] **4.2.10** One-tap quick reply options
- [ ] **4.2.11** Order history on request

##### WhatsApp Admin
- [ ] **4.2.12** Template message management
- [ ] **4.2.13** Conversation history viewing
- [ ] **4.2.14** Response time tracking
- [ ] **4.2.15** WhatsApp analytics dashboard

#### 4.3 Advanced Push Notifications

##### Push Infrastructure
- [ ] **4.3.1** Web push service worker setup
- [ ] **4.3.2** Push subscription management
- [ ] **4.3.3** Push notification permission handling
- [ ] **4.3.4** Browser compatibility testing

##### Push Triggers
- [ ] **4.3.5** New product arrivals
- [ ] **4.3.6** Price drop on wishlisted items
- [ ] **4.3.7** Back-in-stock alerts
- [ ] **4.3.8** Abandoned cart reminder
- [ ] **4.3.9** Flash sale announcements
- [ ] **4.3.10** Order status changes
- [ ] **4.3.11** Personalized offers based on history

##### Push Admin
- [ ] **4.3.12** Push campaign builder
- [ ] **4.3.13** Audience segmentation
- [ ] **4.3.14** Push scheduling
- [ ] **4.3.15** Push analytics (sent, delivered, clicked)

---

### Phase 5: Security, Performance & Audit (Weeks 19-20)

#### 5.1 Advanced Security Hardening

##### API Security
- [ ] **5.1.1** Rate limiting on all endpoints
- [ ] **5.1.2** Request throttling per IP/user
- [ ] **5.1.3** SQL injection prevention (parameterized queries)
- [ ] **5.1.4** XSS protection headers
- [ ] **5.1.5** CSRF token validation
- [ ] **5.1.6** Input sanitization middleware

##### Authentication Security
- [ ] **5.1.7** Strong password policy enforcement
- [ ] **5.1.8** Two-factor authentication for admin
- [ ] **5.1.9** Login attempt limiting (5 attempts → lockout)
- [ ] **5.1.10** Secure session management
- [ ] **5.1.11** JWT token expiration and refresh
- [ ] **5.1.12** Secure cookie settings (HttpOnly, Secure, SameSite)

##### Infrastructure Security
- [ ] **5.1.13** HTTPS enforcement
- [ ] **5.1.14** Security headers (CSP, HSTS, X-Frame-Options)
- [ ] **5.1.15** File upload validation (type, size, content)
- [ ] **5.1.16** Automated daily database backups
- [ ] **5.1.17** Backup verification and restore testing
- [ ] **5.1.18** Environment variable security

#### 5.2 Performance Optimization

##### Database Optimization
- [ ] **5.2.1** Create indexes for frequently queried columns
- [ ] **5.2.2** Query optimization and N+1 prevention
- [ ] **5.2.3** Database connection pooling
- [ ] **5.2.4** Slow query logging and analysis

##### Caching
- [ ] **5.2.5** Redis/Memcached configuration
- [ ] **5.2.6** API response caching
- [ ] **5.2.7** Database query caching
- [ ] **5.2.8** Session caching
- [ ] **5.2.9** Cache invalidation strategies
- [ ] **5.2.10** Page caching for static content

##### Frontend Performance
- [ ] **5.2.11** Image optimization and compression
- [ ] **5.2.12** Lazy loading for images and components
- [ ] **5.2.13** Code splitting and tree shaking
- [ ] **5.2.14** CSS/JS minification
- [ ] **5.2.15** CDN configuration for static assets
- [ ] **5.2.16** Browser caching headers

##### Load Testing
- [ ] **5.2.17** Load testing with expected traffic
- [ ] **5.2.18** Stress testing for peak scenarios
- [ ] **5.2.19** Performance baseline documentation

#### 5.3 Comprehensive Audit Logging

##### Audit System
- [ ] **5.3.1** Create audit logs table structure
- [ ] **5.3.2** Audit middleware for tracking
- [ ] **5.3.3** Automatic timestamp logging
- [ ] **5.3.4** User identification in logs
- [ ] **5.3.5** IP address logging
- [ ] **5.3.6** Action type categorization

##### Tracked Actions
- [ ] **5.3.7** Admin actions (product/order/user changes)
- [ ] **5.3.8** Order status changes
- [ ] **5.3.9** Payment transactions
- [ ] **5.3.10** User login/logout events
- [ ] **5.3.11** Profile changes
- [ ] **5.3.12** Failed login attempts
- [ ] **5.3.13** Promo code usage
- [ ] **5.3.14** Review approvals/rejections
- [ ] **5.3.15** System errors and exceptions

##### Audit Admin Interface
- [ ] **5.3.16** Searchable log viewer
- [ ] **5.3.17** Filter by user, action, date range
- [ ] **5.3.18** Export audit logs (CSV/PDF)
- [ ] **5.3.19** 90-day retention policy
- [ ] **5.3.20** Real-time activity feed for admins

---

## 🎨 UI/UX DESIGN GUIDELINES

### Design System Foundation

#### Typography Hierarchy

- **Primary Font**: Inter or Poppins (clean, modern sans-serif)
- **Headings**: Bold weights for hierarchy
  - H1: 2.5rem (40px)
  - H2: 2rem (32px)
  - H3: 1.5rem (24px)
  - H4: 1.25rem (20px)
- **Body Text**: Regular weight, 1rem (16px) base
- **Captions**: 0.875rem (14px) for secondary info
- **Line Height**: 1.5 for readability

#### Color Palette

##### Primary Colors
- **Primary Blue**: #1e40af (trust, professionalism)
- **Dark Blue**: #1e3a8a (headers, emphasis)
- **Steel Gray**: #64748b (secondary text, borders)

##### Secondary Colors
- **Light Gray**: #f8fafc (backgrounds)
- **Pure White**: #ffffff (content areas)
- **Dark Text**: #1f2937 (primary text)

##### Accent Colors
- **Warning Orange**: #f59e0b (CTAs, alerts)
- **Success Green**: #10b981 (confirmations)
- **Error Red**: #ef4444 (errors, warnings)

#### Spacing System

```
Base unit: 8px
Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

Usage:
- Padding: Multiples of 4px or 8px
- Margins: Multiples of 8px
- Component spacing: 16px or 24px
- Section spacing: 48px or 64px
```

### Component Library

#### Buttons

| Type | Style | Usage |
|------|-------|-------|
| Primary | Solid blue background, white text | Main CTAs (Add to Cart, Checkout) |
| Secondary | Outlined border, blue text | Secondary actions (View Details) |
| Tertiary | Text only, hover underline | Links, minor actions |
| Danger | Red background or border | Destructive actions (Delete, Remove) |

#### Cards

```
- Border radius: 8px (rounded-lg)
- Shadow: subtle drop-shadow (shadow-sm)
- Padding: 16px or 24px
- Hover state: slight elevation (shadow-md)
```

#### Forms & Inputs

```
- Input height: 44px (touch-friendly)
- Border: 1px solid gray-300
- Focus: blue border + ring
- Error: red border + text
- Label: above input, semi-bold
- Placeholder: gray-400, italic
```

#### Navigation

- Header: Fixed, white background, subtle shadow
- Mobile: Hamburger menu with slide-out drawer
- Active state: Blue underline or background
- Cart icon: Red badge for item count

### Responsive Design Strategy

#### Breakpoints

```
sm: 640px   (landscape phones)
md: 768px   (tablets)
lg: 1024px  (laptops)
xl: 1280px  (desktops)
2xl: 1536px (large screens)
```

#### Mobile-First Approach

1. Design for 320px-375px first
2. Progressive enhancement for larger screens
3. Touch targets: minimum 44px × 44px
4. Thumb-friendly navigation (bottom for key actions)
5. Simplified forms on mobile
6. Swipe gestures for carousels

### Automotive Theme Elements

#### Icons

- Use automotive-themed icons where appropriate
- Car, engine, wheel, tools, oil can, battery
- Consistent stroke width: 2px
- Size: 24px default, 20px for inline

#### Visual Elements

- Product images: High quality, white background
- Hero images: Professional automotive photography
- Category icons: Simple, recognizable silhouettes
- Trust badges: Secure payment, verified seller

### Accessibility Standards (WCAG 2.1 AA)

- [ ] Color contrast ratio: 4.5:1 minimum for text
- [ ] Keyboard navigation support
- [ ] Screen reader compatible
- [ ] Focus indicators visible
- [ ] Alt text for all images
- [ ] Semantic HTML structure
- [ ] Skip to main content link
- [ ] Form labels and error messages

### Internationalization (Arabic/English)

#### RTL Support

```css
/* CSS direction switching */
html[dir="rtl"] {
  direction: rtl;
  text-align: right;
}
```

#### Language Toggle

- Location: Header (top right)
- Style: Flag icons or AR/EN text
- Persistence: localStorage

#### Considerations

- Mirror layout for RTL
- Arabic numerals option
- Date format: DD/MM/YYYY
- Currency: EGP (Egyptian Pound)

---

## 🔧 TECHNICAL IMPLEMENTATION REQUIREMENTS

### Backend API Specifications

#### API Versioning & Structure

```
Base URL: /api/v1/
Content-Type: application/json
Authentication: Bearer token (Sanctum)
```

#### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Customer registration |
| POST | /auth/login | Customer login |
| POST | /auth/logout | Customer logout |
| POST | /auth/refresh | Refresh token |
| POST | /auth/forgot-password | Request password reset |
| POST | /auth/reset-password | Reset password with token |
| GET | /auth/verify-email/{token} | Email verification |

#### User Management Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /user/profile | Get user profile |
| PUT | /user/profile | Update user profile |
| POST | /user/avatar | Upload profile picture |
| PUT | /user/password | Change password |
| GET | /user/addresses | List addresses |
| POST | /user/addresses | Create address |
| PUT | /user/addresses/{id} | Update address |
| DELETE | /user/addresses/{id} | Delete address |

#### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /products | List products (paginated) |
| GET | /products/{slug} | Product detail |
| GET | /products/search | Search products |
| GET | /products/featured | Featured products |
| GET | /products/new-arrivals | New products |
| GET | /products/category/{slug} | Products by category |

#### Category Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /categories | List all categories |
| GET | /categories/tree | Category hierarchy |
| GET | /categories/{slug} | Category detail |

#### Cart Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /cart | Get cart contents |
| POST | /cart/add | Add item to cart |
| PUT | /cart/update/{id} | Update cart item quantity |
| DELETE | /cart/remove/{id} | Remove cart item |
| DELETE | /cart/clear | Clear entire cart |
| POST | /cart/apply-promo | Apply promo code |
| DELETE | /cart/remove-promo | Remove promo code |

#### Order Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /orders | List user orders |
| GET | /orders/{id} | Order detail |
| POST | /orders | Create order (checkout) |
| POST | /orders/{id}/cancel | Cancel order |
| GET | /orders/{id}/invoice | Download invoice PDF |

#### Payment Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /payment/create-intention | Create Paymob payment |
| POST | /payment/webhook | Paymob callback |
| GET | /payment/status/{id} | Check payment status |

#### Wishlist Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /wishlist | Get wishlist items |
| POST | /wishlist/add | Add to wishlist |
| DELETE | /wishlist/remove/{id} | Remove from wishlist |

#### Review Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /products/{id}/reviews | Get product reviews |
| POST | /products/{id}/reviews | Create review |
| PUT | /reviews/{id} | Update own review |
| DELETE | /reviews/{id} | Delete own review |

### Database Schema Requirements

#### Core Tables

```
users
├── id (BIGINT, PK)
├── name (VARCHAR)
├── email (VARCHAR, UNIQUE)
├── phone (VARCHAR)
├── password (VARCHAR)
├── email_verified_at (TIMESTAMP)
├── role (ENUM: customer, admin)
├── is_active (BOOLEAN)
├── created_at
└── updated_at

user_addresses
├── id (BIGINT, PK)
├── user_id (FK)
├── label (VARCHAR: home, work, other)
├── address_line_1 (VARCHAR)
├── address_line_2 (VARCHAR, nullable)
├── city (VARCHAR)
├── state (VARCHAR)
├── postal_code (VARCHAR)
├── is_default (BOOLEAN)
├── created_at
└── updated_at

categories
├── id (BIGINT, PK)
├── parent_id (FK, nullable)
├── name_en (VARCHAR)
├── name_ar (VARCHAR)
├── slug (VARCHAR, UNIQUE)
├── icon (VARCHAR)
├── image (VARCHAR)
├── description (TEXT)
├── meta_title (VARCHAR)
├── meta_description (TEXT)
├── is_active (BOOLEAN)
├── sort_order (INT)
├── created_at
└── updated_at

products
├── id (BIGINT, PK)
├── category_id (FK)
├── sku (VARCHAR, UNIQUE)
├── name_en (VARCHAR)
├── name_ar (VARCHAR)
├── slug (VARCHAR, UNIQUE)
├── description_en (TEXT)
├── description_ar (TEXT)
├── price (DECIMAL)
├── sale_price (DECIMAL, nullable)
├── quantity (INT)
├── low_stock_threshold (INT)
├── is_featured (BOOLEAN)
├── is_active (BOOLEAN)
├── meta_title (VARCHAR)
├── meta_description (TEXT)
├── compatible_cars (JSON)
├── specifications (JSON)
├── created_at
└── updated_at

product_images
├── id (BIGINT, PK)
├── product_id (FK)
├── image_path (VARCHAR)
├── alt_text (VARCHAR)
├── is_primary (BOOLEAN)
├── sort_order (INT)
├── created_at
└── updated_at

orders
├── id (BIGINT, PK)
├── user_id (FK)
├── order_number (VARCHAR, UNIQUE)
├── status (ENUM: pending, processing, shipped, delivered, cancelled)
├── subtotal (DECIMAL)
├── discount_amount (DECIMAL)
├── shipping_amount (DECIMAL)
├── total (DECIMAL)
├── deposit_amount (DECIMAL)
├── remaining_amount (DECIMAL)
├── promo_code_id (FK, nullable)
├── shipping_address_id (FK)
├── payment_method (ENUM: cash, visa)
├── payment_status (ENUM: pending, partial, paid, refunded)
├── notes (TEXT)
├── shipped_at (TIMESTAMP)
├── delivered_at (TIMESTAMP)
├── created_at
└── updated_at

order_items
├── id (BIGINT, PK)
├── order_id (FK)
├── product_id (FK)
├── product_name (VARCHAR)
├── product_sku (VARCHAR)
├── quantity (INT)
├── unit_price (DECIMAL)
├── total_price (DECIMAL)
├── created_at
└── updated_at

promo_codes
├── id (BIGINT, PK)
├── code (VARCHAR, UNIQUE)
├── type (ENUM: percentage, fixed, bogo)
├── value (DECIMAL)
├── min_order_amount (DECIMAL, nullable)
├── max_discount (DECIMAL, nullable)
├── usage_limit (INT, nullable)
├── used_count (INT)
├── starts_at (TIMESTAMP)
├── expires_at (TIMESTAMP)
├── is_active (BOOLEAN)
├── applies_to (ENUM: all, category, product)
├── category_id (FK, nullable)
├── product_id (FK, nullable)
├── created_at
└── updated_at

reviews
├── id (BIGINT, PK)
├── user_id (FK)
├── product_id (FK)
├── order_id (FK)
├── rating (INT: 1-5)
├── title (VARCHAR)
├── comment (TEXT)
├── is_approved (BOOLEAN)
├── admin_response (TEXT, nullable)
├── created_at
└── updated_at

review_images
├── id (BIGINT, PK)
├── review_id (FK)
├── image_path (VARCHAR)
├── created_at
└── updated_at

wishlists
├── id (BIGINT, PK)
├── user_id (FK)
├── product_id (FK)
├── created_at
└── updated_at
```

#### Premium Feature Tables

```
chatbot_conversations
├── id (BIGINT, PK)
├── user_id (FK, nullable)
├── session_id (VARCHAR)
├── status (ENUM: active, closed, escalated)
├── created_at
└── updated_at

chatbot_messages
├── id (BIGINT, PK)
├── conversation_id (FK)
├── sender_type (ENUM: user, bot, agent)
├── message (TEXT)
├── intent (VARCHAR, nullable)
├── confidence (DECIMAL, nullable)
├── created_at

abandoned_carts
├── id (BIGINT, PK)
├── user_id (FK)
├── cart_data (JSON)
├── recovery_email_sent_at (TIMESTAMP, nullable)
├── recovery_sms_sent_at (TIMESTAMP, nullable)
├── recovered_at (TIMESTAMP, nullable)
├── created_at
└── updated_at

car_models
├── id (BIGINT, PK)
├── brand (VARCHAR)
├── model (VARCHAR)
├── year_start (INT)
├── year_end (INT)
├── engine_types (JSON)
├── created_at
└── updated_at

maintenance_schedules
├── id (BIGINT, PK)
├── car_model_id (FK)
├── service_type (VARCHAR)
├── interval_km (INT)
├── interval_months (INT)
├── description (TEXT)
├── related_products (JSON)
├── created_at
└── updated_at

user_vehicles
├── id (BIGINT, PK)
├── user_id (FK)
├── car_model_id (FK)
├── nickname (VARCHAR)
├── year (INT)
├── current_mileage (INT)
├── created_at
└── updated_at

articles
├── id (BIGINT, PK)
├── title_en (VARCHAR)
├── title_ar (VARCHAR)
├── slug (VARCHAR, UNIQUE)
├── content_en (TEXT)
├── content_ar (TEXT)
├── featured_image (VARCHAR)
├── category (VARCHAR)
├── tags (JSON)
├── is_published (BOOLEAN)
├── meta_title (VARCHAR)
├── meta_description (TEXT)
├── related_products (JSON)
├── published_at (TIMESTAMP)
├── created_at
└── updated_at

sms_logs
├── id (BIGINT, PK)
├── user_id (FK)
├── phone_number (VARCHAR)
├── message (TEXT)
├── type (VARCHAR: order, promo, cart, etc.)
├── status (ENUM: pending, sent, delivered, failed)
├── provider_response (JSON)
├── created_at

whatsapp_logs
├── id (BIGINT, PK)
├── user_id (FK)
├── phone_number (VARCHAR)
├── template_name (VARCHAR)
├── message (TEXT)
├── media_url (VARCHAR, nullable)
├── status (ENUM: pending, sent, delivered, read, failed)
├── provider_response (JSON)
├── created_at

audit_logs
├── id (BIGINT, PK)
├── user_id (FK, nullable)
├── action (VARCHAR)
├── entity_type (VARCHAR)
├── entity_id (BIGINT)
├── old_values (JSON)
├── new_values (JSON)
├── ip_address (VARCHAR)
├── user_agent (VARCHAR)
├── created_at

push_subscriptions
├── id (BIGINT, PK)
├── user_id (FK)
├── endpoint (TEXT)
├── p256dh_key (VARCHAR)
├── auth_key (VARCHAR)
├── is_active (BOOLEAN)
├── created_at
└── updated_at

admin_roles
├── id (BIGINT, PK)
├── name (VARCHAR)
├── permissions (JSON)
├── created_at
└── updated_at

admin_activity_logs
├── id (BIGINT, PK)
├── admin_id (FK)
├── action (VARCHAR)
├── description (TEXT)
├── ip_address (VARCHAR)
├── created_at
```

### Security Implementation

#### Rate Limiting Configuration

```php
// config/sanctum.php
'rate_limiting' => [
    'api' => '60,1',           // 60 requests per minute
    'login' => '5,1',          // 5 attempts per minute
    'register' => '5,1',       // 5 registrations per minute
    'password-reset' => '3,1', // 3 resets per minute
    'payment' => '10,1',       // 10 payment attempts per minute
]
```

#### Password Policy

```php
// Minimum requirements
- Length: 8+ characters
- Must contain: uppercase, lowercase, number
- Optional: special character
- Cannot match: email, name, common passwords
```

#### Input Validation

```php
// Always validate:
- Email format and uniqueness
- Phone number format (Egyptian)
- Prices and quantities (positive integers)
- Image uploads (type: jpg, png, webp; size: max 5MB)
- Text inputs (sanitize HTML, XSS prevention)
```

### Performance Requirements

#### Target Metrics

| Metric | Target |
|--------|--------|
| Initial page load | < 3 seconds |
| API response time | < 500ms |
| Time to interactive | < 5 seconds |
| Lighthouse score | > 80 |
| Database queries per page | < 20 |

#### Caching Strategy

```
Redis Configuration:
- Session storage: Redis
- Cache driver: Redis
- Queue driver: Redis

Cache TTL:
- Product listings: 1 hour
- Category tree: 24 hours
- Static content: 1 week
- User-specific: No cache
```

---

## 📊 ADMIN PANEL FEATURES (FILAMENT)

### Dashboard Widgets

| Widget | Description |
|--------|-------------|
| Revenue Today | Today's total revenue |
| Orders Today | New orders count |
| Pending Orders | Orders awaiting processing |
| Low Stock Alert | Products below threshold |
| New Customers | Today's registrations |
| Top Products | Best sellers this week |
| Sales Chart | Revenue trend (7/30 days) |
| Recent Orders | Latest 10 orders |

### Resources & CRUD

1. **Products** - Full management with image gallery
2. **Categories** - Hierarchical category management
3. **Orders** - Status updates, invoice generation
4. **Customers** - User management, order history
5. **Promo Codes** - Create/manage discounts
6. **Reviews** - Moderation queue
7. **Articles** - Content management
8. **Maintenance Schedules** - Car service data
9. **SMS Campaigns** - Bulk SMS management
10. **Audit Logs** - Activity tracking

### Admin Roles (5 Types)

| Role | Permissions |
|------|-------------|
| **Super Admin** | Full access to everything |
| **Order Manager** | Orders, shipping, refunds |
| **Product Manager** | Products, categories, inventory |
| **Marketing** | Promo codes, campaigns, content |
| **Reports** | View-only analytics and reports |

---

## 📅 PROJECT TIMELINE SUMMARY

| Phase | Component | Duration | Investment |
|-------|-----------|----------|------------|
| 1 | Foundation & Core Platform | 9 weeks | 120,000 EGP |
| 2 | AI Intelligence & Automation | 4 weeks | 35,000 EGP |
| 3 | Content & Education System | 3 weeks | 20,000 EGP |
| 4 | Multi-Channel Notifications | 2 weeks | 15,000 EGP |
| 5 | Security, Performance & Audit | 2 weeks | 10,000 EGP |

**Total Timeline:** 20 weeks (5 months)
**Total Investment:** **200,000 EGP**

---

## 📦 DELIVERABLES

### Code Deliverables

- [ ] Laravel backend with REST API
- [ ] React frontend customer interface
- [ ] Laravel Filament admin panel
- [ ] MySQL database with all migrations
- [ ] API documentation (Swagger/Postman)

### Documentation

- [ ] Technical architecture document
- [ ] API endpoint documentation
- [ ] Admin user guide
- [ ] Customer user guide
- [ ] Deployment guide

### Support

- [ ] 60-day post-launch stabilization
- [ ] Bug fixes during stabilization period
- [ ] Knowledge transfer sessions
- [ ] Deployment assistance

---

## ⚠️ IMPORTANT NOTES

| Item | Details |
|------|---------|
| **Hosting** | To be provided by client |
| **Domain** | To be provided by client |
| **SSL Certificate** | Required for production (HTTPS) |
| **SMS Costs** | Per-message fees apply (third-party) |
| **WhatsApp** | Meta Business API fees may apply |
| **Paymob Fees** | Transaction fees per payment |
| **AI Training** | Initial setup with common scenarios |
| **Content** | Product images and descriptions by client |
| **Initial Data** | Product catalog to be provided by client |

---

## 🚀 GETTING STARTED

### Prerequisites

```
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8.0
- Redis (recommended)
```

### Local Development Setup

```bash
# 1. Clone repository
git clone <repository-url>
cd autoparts-marketplace

# 2. Backend setup
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve

# 3. Frontend setup (new terminal)
cd frontend
npm install
npm run dev
```

### Environment Variables

```env
# Backend (.env)
APP_NAME="AutoParts Marketplace"
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=autoparts
DB_USERNAME=root
DB_PASSWORD=

# Paymob
PAYMOB_API_KEY=
PAYMOB_INTEGRATION_ID=
PAYMOB_IFRAME_ID=

# SMS Provider
SMS_API_KEY=
SMS_SENDER_ID=

# WhatsApp
WHATSAPP_API_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
```

---

## 📞 SUPPORT & CONTACT

For any questions or clarifications regarding this project:

- **Developer Team**: [Contact Information]
- **Project Manager**: [Contact Information]
- **Technical Lead**: [Contact Information]

---

**End of Project Instructions – AutoParts Marketplace Premium Enterprise Ecosystem**

---

*Document Version: 1.0*
*Last Updated: January 2026*
*Project Investment: 200,000 EGP*
