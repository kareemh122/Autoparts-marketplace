import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  Truck,
  Shield,
  RotateCcw,
  Check,
  Share2,
  Copy,
  MessageSquare,
  ThumbsUp,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import RecommendedProducts from "@/components/RecommendedProducts";

// Enhanced product specifications for demo
const productSpecifications = {
  "1": { // Ceramic Brake Pads
    "Material": "Ceramic Composite",
    "Position": "Front & Rear",
    "Noise Level": "Ultra Quiet",
    "Dust Level": "Low Dust",
    "Operating Temp": "-40°C to 600°C",
    "Warranty": "2 Years / 50,000 km",
    "OE Part Number": "BP-CRM-2024",
    "Weight": "1.2 kg per set",
  },
  "4": { // Air Filter
    "Filter Type": "High-Flow Performance",
    "Material": "Cotton Gauze",
    "Filtration": "99.2% Efficiency",
    "Reusable": "Yes - Washable",
    "Service Life": "50,000 km",
    "Flow Rate": "+15% vs OEM",
    "Dimensions": "280mm x 180mm x 45mm",
    "Weight": "350g",
  },
  "7": { // LED Headlights
    "Bulb Type": "H7 LED",
    "Color Temperature": "6000K Pure White",
    "Lumens": "12,000 LM per pair",
    "Wattage": "55W",
    "Lifespan": "50,000 hours",
    "Waterproof": "IP68 Rated",
    "Canbus Compatible": "Yes",
    "Installation": "Plug & Play",
  },
  "10": { // Engine Oil
    "Viscosity": "5W-30",
    "Type": "Full Synthetic",
    "API Rating": "SN Plus",
    "ACEA": "A3/B4",
    "Volume": "4 Liters",
    "OEM Approvals": "VW 502/505, MB 229.5",
    "Change Interval": "10,000 km",
    "Pour Point": "-42°C",
  },
  "15": { // Dash Cam
    "Resolution": "4K UHD 2160p",
    "Frame Rate": "30 fps",
    "Display": "3\" IPS LCD",
    "Field of View": "170° Wide Angle",
    "GPS": "Built-in GPS Logger",
    "Night Vision": "Sony STARVIS Sensor",
    "Storage": "Up to 256GB microSD",
    "G-Sensor": "3-axis Accelerometer",
    "Parking Mode": "Motion Detection",
    "Loop Recording": "Yes",
  },
};

// Enhanced product descriptions for demo
const productDescriptions = {
  "1": `## Premium Ceramic Brake Pads

Experience the ultimate in braking performance with our Premium Ceramic Brake Pads. Engineered using advanced ceramic composite technology, these brake pads deliver:

### Key Features
- **Ultra-Quiet Operation**: Advanced noise-dampening shims eliminate brake squeal
- **Low Dust Formula**: Keeps your wheels cleaner, longer
- **Consistent Performance**: Maintains braking power across temperature ranges
- **Extended Rotor Life**: Gentle on rotors while providing strong stopping power

### Why Choose Ceramic?
Ceramic brake pads are the preferred choice for drivers who want the best combination of performance, comfort, and longevity. Unlike semi-metallic pads, ceramic compounds produce less dust and noise while offering smooth, consistent braking.

### Installation
Professional installation recommended. Includes all necessary hardware and installation guide.`,
  
  "4": `## Performance Air Filter

Breathe new life into your engine with our High-Flow Performance Air Filter. Designed for enthusiasts who demand more from their vehicles.

### Performance Benefits
- **+15% Airflow**: Compared to restrictive OEM paper filters
- **Improved Throttle Response**: Feel the difference in acceleration
- **Better Fuel Economy**: Optimal air-fuel mixture = efficiency
- **Lifetime Value**: Washable and reusable - buy once, use forever

### Technology
Our cotton gauze filter media is oiled to trap particles while allowing maximum airflow. The pleated design provides more surface area, reducing restriction even as the filter captures contaminants.

### Maintenance
Simply wash with our filter cleaner, re-oil, and reinstall. One filter can last the lifetime of your vehicle with proper care.`,

  "7": `## LED Headlight Bulbs H7

Upgrade your visibility and safety with our premium LED headlight conversion kit. See the road better and be seen by others.

### Why LED?
- **6x Brighter**: Than halogen bulbs
- **Instant On**: No warm-up time needed
- **50,000 Hour Life**: Outlasts your car
- **Lower Power**: 55W vs 100W halogen

### Technical Excellence
- **Dual-sided Chips**: Perfect beam pattern with no dark spots
- **Built-in Cooling Fan**: Prevents overheating and extends life
- **Aircraft-grade Aluminum**: Superior heat dissipation
- **Canbus Compatible**: No error codes on most vehicles

### Easy Installation
Direct plug-and-play replacement for H7 halogen bulbs. No modifications required. Most installations complete in 15 minutes.`,

  "10": `## Engine Oil 5W-30 Full Synthetic

Protect your engine with laboratory-engineered full synthetic motor oil. Formulated for maximum protection and performance.

### Advanced Protection
- **Superior Wear Protection**: Advanced additive package
- **Excellent Cold Starts**: Flows instantly at -40°C
- **High-Temperature Stability**: Maintains viscosity at extreme temps
- **Fuel Economy**: Low friction formula saves fuel

### Meets & Exceeds
- API SN Plus certified
- Suitable for turbocharged engines
- Compatible with catalytic converters
- Approved by major manufacturers

### Oil Change Made Easy
4-liter pack is perfect for most 4-cylinder engines. Remember to also replace your oil filter for best results.`,

  "15": `## 4K Dash Cam with GPS

Your reliable witness on the road. Capture every moment in stunning 4K clarity with built-in GPS tracking.

### Crystal Clear Recording
- **4K Ultra HD**: Capture license plates and details with ease
- **Night Vision**: Sony STARVIS sensor excels in low light
- **Wide Angle**: 170° lens covers multiple lanes

### Smart Features
- **GPS Logger**: Records location and speed data
- **G-Sensor**: Auto-saves footage during collisions
- **Parking Mode**: Monitors your car even when parked
- **Loop Recording**: Never runs out of storage

### What's Included
- 4K Dash Camera
- Suction Cup Mount
- 12V Power Cable
- USB Cable
- Quick Start Guide`,
};

export default function ProductDetail() {
  const queryClient = useQueryClient();
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: () =>
      base44.entities.Product.filter({ id: productId }).then((res) => res[0]),
    enabled: !!productId,
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", productId],
    queryFn: () =>
      base44.entities.Review.filter({
        product_id: productId,
        is_approved: true,
      }),
    enabled: !!productId,
  });

  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) return base44.entities.CartItem.filter({ user_id: user.id });
      } catch {
        return [];
      }
      return [];
    },
  });

  const { data: wishlistItems = [] } = useQuery({
    queryKey: ["wishlist-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) return base44.entities.Wishlist.filter({ user_id: user.id });
      } catch {
        return [];
      }
      return [];
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login to add items to cart");

      const existingItem = cartItems.find(
        (item) => item.product_id === product.id,
      );
      if (existingItem) {
        return base44.entities.CartItem.update(existingItem.id, {
          quantity: existingItem.quantity + quantity,
        });
      }
      return base44.entities.CartItem.create({
        user_id: user.id,
        product_id: product.id,
        product_name: product.name_en,
        product_image: product.images?.[0],
        product_price: product.sale_price || product.price,
        quantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Added to cart!");
    },
    onError: (error) => toast.error(error.message),
  });

  const addToWishlistMutation = useMutation({
    mutationFn: async () => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login");

      const existingItem = wishlistItems.find(
        (item) => item.product_id === product.id,
      );
      if (existingItem) {
        return base44.entities.Wishlist.delete(existingItem.id);
      }
      return base44.entities.Wishlist.create({
        user_id: user.id,
        product_id: product.id,
        product_name: product.name_en,
        product_image: product.images?.[0],
        product_price: product.sale_price || product.price,
      });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-items"] }),
  });

  const submitReviewMutation = useMutation({
    mutationFn: async () => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login to submit a review");
      
      return base44.entities.Review.create({
        product_id: productId,
        user_id: user.id,
        user_name: user.name,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment,
        is_approved: true, // Auto-approve for demo
        is_verified_purchase: true,
        created_at: new Date().toISOString(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", productId] });
      setIsReviewDialogOpen(false);
      setReviewRating(5);
      setReviewComment("");
      setReviewTitle("");
      toast.success("Thank you for your review!");
    },
    onError: (error) => toast.error(error.message),
  });

  const isInWishlist = wishlistItems.some(
    (item) => item.product_id === productId,
  );
  const discount = product?.sale_price
    ? Math.round((1 - product.sale_price / product.price) * 100)
    : 0;

  // Get enhanced description/specs or fallback to product data
  const enhancedDescription = productDescriptions[productId] || product?.description_en;
  const enhancedSpecs = productSpecifications[productId] || product?.specifications || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="aspect-square bg-slate-200 rounded-2xl" />
              <div className="space-y-4">
                <div className="h-8 bg-slate-200 rounded w-3/4" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
                <div className="h-12 bg-slate-200 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Product not found
          </h2>
          <Link to={createPageUrl("Products")}>
            <Button className="mt-4">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : ["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800"];

  // Calculate review stats
  const avgRating = reviews.length > 0 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
    : product.rating || 0;
  const ratingCounts = [5, 4, 3, 2, 1].map(r => ({
    rating: r,
    count: reviews.filter(rev => rev.rating === r).length,
    percentage: reviews.length > 0 ? (reviews.filter(rev => rev.rating === r).length / reviews.length) * 100 : 0
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white"
    >
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to={createPageUrl("Home")} className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link to={createPageUrl("Products")} className="hover:text-blue-600">
            Products
          </Link>
          <span>/</span>
          <span className="text-slate-800">{product.name_en}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <AnimatedSection direction="left">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={images[selectedImage]}
                    alt={product.name_en}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {discount > 0 && (
                    <Badge className="bg-red-500 text-white text-lg px-3 py-1">
                      -{discount}%
                    </Badge>
                  )}
                  {product.is_featured && (
                    <Badge className="bg-amber-500 text-white">Featured</Badge>
                  )}
                </div>

                {/* Navigation */}
                {images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-lg"
                      onClick={() =>
                        setSelectedImage(
                          (prev) => (prev - 1 + images.length) % images.length,
                        )
                      }
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-lg"
                      onClick={() =>
                        setSelectedImage((prev) => (prev + 1) % images.length)
                      }
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        i === selectedImage
                          ? "border-blue-600"
                          : "border-transparent hover:border-slate-300"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Product Info */}
          <AnimatedSection direction="right" delay={0.1}>
            <div className="space-y-6">
              {/* Title & Rating */}
              <div>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                  {product.name_en}
                </h1>
                <p className="text-slate-500 mb-4">SKU: {product.sku}</p>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(avgRating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-slate-600">
                    {avgRating.toFixed(1)} ({reviews.length || product.review_count || 0} reviews)
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="text-green-600">
                    {product.sold_count || 0} sold
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="flex items-end gap-4">
                  <span className="text-4xl font-bold text-blue-600">
                    EGP {(product.sale_price || product.price).toLocaleString()}
                  </span>
                  {product.sale_price && (
                    <span className="text-xl text-slate-400 line-through">
                      EGP {product.price.toLocaleString()}
                    </span>
                  )}
                </div>
                {discount > 0 && (
                  <p className="text-green-600 mt-2 font-medium">
                    You save EGP{" "}
                    {(product.price - product.sale_price).toLocaleString()} (
                    {discount}%)
                  </p>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.quantity > 0 ? (
                  <>
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-green-600 font-medium">In Stock</span>
                    {product.quantity <= product.low_stock_threshold && (
                      <Badge
                        variant="outline"
                        className="text-amber-600 border-amber-300"
                      >
                        Only {product.quantity} left
                      </Badge>
                    )}
                  </>
                ) : (
                  <Badge
                    variant="outline"
                    className="text-red-600 border-red-300"
                  >
                    Out of Stock
                  </Badge>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              {product.quantity > 0 && (
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center border rounded-xl">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">
                      {quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setQuantity(Math.min(product.quantity, quantity + 1))
                      }
                      disabled={quantity >= product.quantity}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  <Button
                    size="lg"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 h-12"
                    onClick={() => addToCartMutation.mutate()}
                    disabled={addToCartMutation.isPending}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    className={`h-12 w-12 ${isInWishlist ? "text-red-500 border-red-500" : ""}`}
                    onClick={() => addToWishlistMutation.mutate()}
                  >
                    <Heart
                      className={`w-5 h-5 ${isInWishlist ? "fill-red-500" : ""}`}
                    />
                  </Button>
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-blue-100 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-xs text-slate-600">Free Shipping</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-slate-600">Warranty</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-amber-100 flex items-center justify-center">
                    <RotateCcw className="w-6 h-6 text-amber-600" />
                  </div>
                  <p className="text-xs text-slate-600">Easy Returns</p>
                </div>
              </div>

              {/* Compatible Cars */}
              {product.compatible_cars?.length > 0 && (
                <div className="pt-6 border-t">
                  <h3 className="font-semibold text-slate-800 mb-3">
                    Compatible Vehicles
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.compatible_cars.map((car, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-slate-100"
                      >
                        {car}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>

        {/* Tabs Section */}
        <AnimatedSection delay={0.2} className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="specifications"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600"
              >
                Reviews ({reviews.length || product.review_count || 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose max-w-none">
                {enhancedDescription ? (
                  <div className="space-y-4">
                    {enhancedDescription.split('\n\n').map((paragraph, i) => {
                      if (paragraph.startsWith('##')) {
                        return <h2 key={i} className="text-2xl font-bold text-slate-800 mt-6 mb-3">{paragraph.replace(/^##\s*/, '')}</h2>;
                      }
                      if (paragraph.startsWith('###')) {
                        return <h3 key={i} className="text-lg font-semibold text-slate-700 mt-4 mb-2">{paragraph.replace(/^###\s*/, '')}</h3>;
                      }
                      if (paragraph.startsWith('- ')) {
                        return (
                          <ul key={i} className="list-disc pl-5 space-y-1">
                            {paragraph.split('\n').map((item, j) => (
                              <li key={j} className="text-slate-600">{item.replace(/^-\s*\*\*/, '').replace(/\*\*:/, ':')}</li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={i} className="text-slate-600 leading-relaxed">{paragraph}</p>;
                    })}
                  </div>
                ) : (
                  <p className="text-slate-600 leading-relaxed">
                    {product.description_en || "No description available."}
                  </p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              {Object.keys(enhancedSpecs).length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(enhancedSpecs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between p-4 bg-slate-50 rounded-lg"
                    >
                      <span className="text-slate-600">{key}</span>
                      <span className="font-medium text-slate-800">
                        {String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertCircle className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                  <p className="text-slate-500">No specifications available for this product.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              {/* Review Summary & Add Button */}
              <div className="flex flex-col md:flex-row gap-8 mb-8 p-6 bg-slate-50 rounded-xl">
                <div className="text-center md:border-r md:pr-8">
                  <div className="text-5xl font-bold text-slate-800">{avgRating.toFixed(1)}</div>
                  <div className="flex items-center justify-center gap-1 my-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(avgRating) ? "text-amber-400 fill-amber-400" : "text-slate-200"}`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-500">{reviews.length || product.review_count || 0} reviews</p>
                </div>
                
                <div className="flex-1 space-y-2">
                  {ratingCounts.map(({ rating, count, percentage }) => (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="w-8 text-sm text-slate-600">{rating}★</span>
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-amber-400 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-8 text-sm text-slate-500">{count}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center md:border-l md:pl-8">
                  <p className="text-slate-600 mb-3">Share your experience</p>
                  <Button onClick={() => setIsReviewDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Write a Review
                  </Button>
                </div>
              </div>

              {/* Review List */}
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-6 bg-slate-50 rounded-xl">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-slate-800">
                              {review.user_name || "Anonymous"}
                            </h4>
                            {review.is_verified_purchase && (
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                <Check className="w-3 h-3 mr-1" />
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? "text-amber-400 fill-amber-400"
                                      : "text-slate-200"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-slate-500">
                              {new Date(review.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-slate-400">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          Helpful
                        </Button>
                      </div>
                      {review.title && (
                        <p className="font-medium text-slate-800 mb-2">
                          {review.title}
                        </p>
                      )}
                      <p className="text-slate-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-xl">
                  <MessageSquare className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                  <p className="text-slate-600 mb-4">No reviews yet. Be the first to review!</p>
                  <Button onClick={() => setIsReviewDialogOpen(true)}>
                    Write the First Review
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </AnimatedSection>

        {/* Related Products */}
        <RecommendedProducts
          currentProductId={productId}
          categoryId={product?.category_id}
          title="Customers Also Bought"
          limit={4}
        />
      </main>

      <Footer />

      {/* Review Dialog */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Write a Review</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label>Your Rating</Label>
              <div className="flex items-center gap-2 mt-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setReviewRating(rating)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        rating <= reviewRating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-200 hover:text-amber-200"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-slate-600">
                  {reviewRating === 5 ? "Excellent" : 
                   reviewRating === 4 ? "Good" :
                   reviewRating === 3 ? "Average" :
                   reviewRating === 2 ? "Poor" : "Terrible"}
                </span>
              </div>
            </div>
            <div>
              <Label>Review Title (Optional)</Label>
              <input
                type="text"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Sum up your experience"
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <Label>Your Review</Label>
              <Textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Tell others about your experience with this product..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReviewDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={() => submitReviewMutation.mutate()}
              disabled={!reviewComment.trim() || submitReviewMutation.isPending}
            >
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
