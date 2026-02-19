import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  User, Mail, Phone, MapPin, Package, Heart, Settings, LogOut, Edit2, Plus, Trash2, Home, Building, Check, CreditCard, Car, MessageSquare, HelpCircle, Bell, Shield, Globe, Moon, Gift, ChevronRight, Star, Clock, AlertCircle, CheckCircle, XCircle, Loader2, Eye, Camera, Award, TrendingUp, ShoppingBag, LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Account() {
  const queryClient = useQueryClient();
  const [activeSection, setActiveSection] = useState("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [isAddingVehicle, setIsAddingVehicle] = useState(false);
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [reviewProduct, setReviewProduct] = useState(null);
  const [newReview, setNewReview] = useState({ rating: 5, title: "", comment: "" });
  const [newAddress, setNewAddress] = useState({ label: "Home", street: "", city: "", area: "", is_default: false });
  const [newVehicle, setNewVehicle] = useState({ make: "", model: "", year: "", license_plate: "" });
  const [newTicket, setNewTicket] = useState({ subject: "", category: "general", description: "" });

  // User query
  const { data: user, isLoading } = useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      try { return await base44.auth.me(); } 
      catch { return null; }
    },
  });

  // Data queries
  const { data: addresses = [] } = useQuery({ queryKey: ["addresses"], queryFn: () => base44.entities.Address.filter({ user_id: user?.id }), enabled: !!user });
  const { data: orders = [] } = useQuery({ queryKey: ["orders"], queryFn: () => base44.entities.Order.filter({ user_id: user?.id }, "-created_at", 20), enabled: !!user });
  const { data: wishlistItems = [] } = useQuery({ queryKey: ["wishlist-items"], queryFn: () => base44.entities.Wishlist.filter({ user_id: user?.id }), enabled: !!user });
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: () => base44.entities.Vehicle.filter({ user_id: user?.id }), enabled: !!user });
  const { data: paymentMethods = [] } = useQuery({ queryKey: ["payment-methods"], queryFn: () => base44.entities.PaymentMethod.filter({ user_id: user?.id }), enabled: !!user });
  const { data: tickets = [] } = useQuery({ queryKey: ["tickets"], queryFn: () => base44.entities.Ticket.filter({ user_id: user?.id }), enabled: !!user });
  const { data: faqs = [] } = useQuery({ queryKey: ["faqs"], queryFn: () => base44.entities.FAQ.list() });
  const { data: loyaltyHistory = [] } = useQuery({ queryKey: ["loyalty-history"], queryFn: () => base44.entities.LoyaltyHistory.filter({ user_id: user?.id }), enabled: !!user });
  const { data: reviews = [] } = useQuery({ queryKey: ["my-reviews"], queryFn: () => base44.entities.Review.filter({ user_id: user?.id }), enabled: !!user });
  const { data: products = [] } = useQuery({ queryKey: ["all-products"], queryFn: () => base44.entities.Product.list() });

  // Mutations
  const addAddressMutation = useMutation({
    mutationFn: (data) => base44.entities.Address.create({ ...data, user_id: user?.id }),
    onSuccess: () => { queryClient.invalidateQueries(["addresses"]); setIsAddingAddress(false); toast.success("Address added!"); }
  });

  const deleteAddressMutation = useMutation({
    mutationFn: (id) => base44.entities.Address.delete(id),
    onSuccess: () => { queryClient.invalidateQueries(["addresses"]); toast.success("Address removed"); }
  });

  const addVehicleMutation = useMutation({
    mutationFn: (data) => base44.entities.Vehicle.create({ ...data, user_id: user?.id }),
    onSuccess: () => { queryClient.invalidateQueries(["vehicles"]); setIsAddingVehicle(false); toast.success("Vehicle added!"); }
  });

  const createTicketMutation = useMutation({
    mutationFn: (data) => base44.entities.Ticket.create({ ...data, user_id: user?.id, user_name: user?.full_name, status: "open", priority: "medium" }),
    onSuccess: () => { queryClient.invalidateQueries(["tickets"]); setIsCreatingTicket(false); toast.success("Ticket submitted!"); }
  });

  const removeFromWishlist = useMutation({
    mutationFn: (id) => base44.entities.Wishlist.delete(id),
    onSuccess: () => { queryClient.invalidateQueries(["wishlist-items"]); toast.success("Removed from wishlist"); }
  });

  const addReviewMutation = useMutation({
    mutationFn: (data) => base44.entities.Review.create(data),
    onSuccess: () => { queryClient.invalidateQueries(["my-reviews"]); setIsAddingReview(false); setReviewProduct(null); toast.success("Review submitted!"); }
  });

  // Sidebar menu items
  const menuItems = [
    { id: "overview", icon: LayoutDashboard, label: "Dashboard" },
    { id: "orders", icon: Package, label: "Orders" },
    { id: "wishlist", icon: Heart, label: "Wishlist", badge: wishlistItems.length },
    { id: "reviews", icon: Star, label: "My Reviews", badge: reviews.length },
    { id: "addresses", icon: MapPin, label: "Addresses" },
    { id: "vehicles", icon: Car, label: "My Vehicles" },
    { id: "payments", icon: CreditCard, label: "Payments" },
    { id: "support", icon: MessageSquare, label: "Support" },
    { id: "settings", icon: Settings, label: "Settings" },
    { id: "faq", icon: HelpCircle, label: "Help & FAQ" },
  ];

  const orderStatusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const ticketStatusColors = {
    open: "bg-yellow-100 text-yellow-700",
    in_progress: "bg-blue-100 text-blue-700",
    resolved: "bg-green-100 text-green-700",
  };

  // Get products eligible for review (from delivered orders)
  const getReviewableProducts = () => {
    const deliveredOrders = orders.filter(o => o.status === "delivered");
    const reviewedProductIds = reviews.map(r => r.product_id);
    const eligibleProducts = [];
    deliveredOrders.forEach(order => {
      (order.items || []).forEach(item => {
        if (!reviewedProductIds.includes(item.product_id)) {
          const product = products.find(p => p.id === item.product_id);
          if (product && !eligibleProducts.find(p => p.id === product.id)) {
            eligibleProducts.push(product);
          }
        }
      });
    });
    return eligibleProducts;
  };

  const handleAddReview = () => {
    if (!reviewProduct) return;
    addReviewMutation.mutate({
      product_id: reviewProduct.id,
      user_id: user?.id,
      user_name: user?.full_name || "Customer",
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment,
      is_verified: true,
      created_date: new Date().toISOString()
    });
    setNewReview({ rating: 5, title: "", comment: "" });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <Card className="p-8 text-center max-w-md">
            <User className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Sign In Required</h2>
            <p className="text-slate-600 mb-6">Please sign in to access your account</p>
            <Link to={createPageUrl("Login")}>
              <Button className="w-full">Sign In</Button>
            </Link>
          </Card>
        </div>
        <Footer />
      </>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Welcome back, {user.full_name?.split(" ")[0]}!</h2>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <Package className="w-8 h-8 mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{orders.length}</p>
                  <p className="text-sm opacity-80">Total Orders</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-pink-500 to-rose-600 text-white">
                <CardContent className="p-4">
                  <Heart className="w-8 h-8 mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{wishlistItems.length}</p>
                  <p className="text-sm opacity-80">Wishlist Items</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                <CardContent className="p-4">
                  <Award className="w-8 h-8 mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{user.loyalty_points || 0}</p>
                  <p className="text-sm opacity-80">Loyalty Points</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                <CardContent className="p-4">
                  <Star className="w-8 h-8 mb-2 opacity-80" />
                  <p className="text-3xl font-bold">{reviews.length}</p>
                  <p className="text-sm opacity-80">Reviews</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setActiveSection("orders")}>View All <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </CardHeader>
              <CardContent>
                {orders.slice(0, 3).map(order => (
                  <div key={order.id} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-slate-500">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={orderStatusColors[order.status]}>{order.status}</Badge>
                      <p className="text-sm font-semibold mt-1">EGP {order.total?.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && <p className="text-center text-slate-500 py-4">No orders yet</p>}
              </CardContent>
            </Card>

            {/* Reviewable Products */}
            {getReviewableProducts().length > 0 && (
              <Card className="border-amber-200 bg-amber-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" /> Products to Review</CardTitle>
                  <CardDescription>Share your experience with products you've purchased</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getReviewableProducts().slice(0, 4).map(product => (
                      <div key={product.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <img src={product.images?.[0] || "https://placehold.co/60x60"} className="w-12 h-12 rounded object-cover" alt="" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{product.name_en}</p>
                        </div>
                        <Button size="sm" onClick={() => { setReviewProduct(product); setIsAddingReview(true); }}>
                          <Star className="w-4 h-4 mr-1" /> Review
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "orders":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Order History</h2>
            <div className="space-y-4">
              {orders.map(order => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-lg">{order.id}</p>
                        <p className="text-sm text-slate-500">{new Date(order.created_at).toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}</p>
                      </div>
                      <Badge className={orderStatusColors[order.status]}>{order.status}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {(order.items || []).slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-center gap-2 bg-slate-50 rounded px-2 py-1">
                          <span className="text-sm">{item.name || "Product"}</span>
                          <Badge variant="outline" className="text-xs">×{item.quantity}</Badge>
                        </div>
                      ))}
                      {(order.items || []).length > 3 && <Badge variant="outline">+{order.items.length - 3} more</Badge>}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-sm text-slate-600">{order.items?.length || 0} items</span>
                      <span className="font-bold text-lg">EGP {order.total?.toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {orders.length === 0 && (
                <Card><CardContent className="py-12 text-center">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No orders yet</p>
                  <Link to={createPageUrl("Products")}><Button className="mt-4">Start Shopping</Button></Link>
                </CardContent></Card>
              )}
            </div>
          </div>
        );

      case "wishlist":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">My Wishlist</h2>
            {wishlistItems.length === 0 ? (
              <Card><CardContent className="py-12 text-center">
                <Heart className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                <p className="text-slate-500">Your wishlist is empty</p>
                <Link to={createPageUrl("Products")}><Button className="mt-4">Browse Products</Button></Link>
              </CardContent></Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {wishlistItems.map(item => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="flex">
                      <img src={item.product?.images?.[0] || "https://placehold.co/120x120"} className="w-28 h-28 object-cover" alt="" />
                      <CardContent className="flex-1 p-4">
                        <Link to={createPageUrl("ProductDetail") + "?id=" + item.product_id} className="font-medium hover:text-blue-600 line-clamp-2">{item.product?.name_en || "Product"}</Link>
                        <p className="font-bold text-blue-600 mt-1">EGP {item.product?.price?.toLocaleString()}</p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm">Add to Cart</Button>
                          <Button size="sm" variant="ghost" onClick={() => removeFromWishlist.mutate(item.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case "reviews":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Reviews</h2>
              {getReviewableProducts().length > 0 && (
                <Button onClick={() => { setReviewProduct(getReviewableProducts()[0]); setIsAddingReview(true); }}>
                  <Plus className="w-4 h-4 mr-2" /> Write Review
                </Button>
              )}
            </div>
            {reviews.length === 0 ? (
              <Card><CardContent className="py-12 text-center">
                <Star className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                <p className="text-slate-500">You haven't written any reviews yet</p>
                {getReviewableProducts().length > 0 && (
                  <Button className="mt-4" onClick={() => { setReviewProduct(getReviewableProducts()[0]); setIsAddingReview(true); }}>Write Your First Review</Button>
                )}
              </CardContent></Card>
            ) : (
              <div className="space-y-4">
                {reviews.map(review => {
                  const product = products.find(p => p.id === review.product_id);
                  return (
                    <Card key={review.id}>
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <img src={product?.images?.[0] || "https://placehold.co/80x80"} className="w-20 h-20 rounded object-cover" alt="" />
                          <div className="flex-1">
                            <Link to={createPageUrl("ProductDetail") + "?id=" + review.product_id} className="font-medium hover:text-blue-600">{product?.name_en || "Product"}</Link>
                            <div className="flex items-center gap-1 my-1">
                              {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />)}
                              <span className="text-sm text-slate-500 ml-2">{new Date(review.created_date).toLocaleDateString()}</span>
                            </div>
                            {review.title && <p className="font-medium">{review.title}</p>}
                            <p className="text-sm text-slate-600">{review.comment}</p>
                            {review.is_verified && <Badge variant="outline" className="mt-2 text-green-600"><CheckCircle className="w-3 h-3 mr-1" /> Verified Purchase</Badge>}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        );

      case "addresses":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Addresses</h2>
              <Button onClick={() => setIsAddingAddress(true)}><Plus className="w-4 h-4 mr-2" /> Add Address</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map(addr => (
                <Card key={addr.id} className={addr.is_default ? "border-blue-500 ring-1 ring-blue-500" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {addr.label === "Home" ? <Home className="w-4 h-4" /> : <Building className="w-4 h-4" />}
                        <span className="font-medium">{addr.label}</span>
                      </div>
                      {addr.is_default && <Badge>Default</Badge>}
                    </div>
                    <p className="text-slate-600">{addr.street}</p>
                    <p className="text-slate-600">{addr.area}, {addr.city}</p>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm"><Edit2 className="w-4 h-4" /></Button>
                      <Button variant="outline" size="sm" onClick={() => deleteAddressMutation.mutate(addr.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {addresses.length === 0 && (
                <Card className="col-span-2"><CardContent className="py-12 text-center">
                  <MapPin className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No addresses saved</p>
                </CardContent></Card>
              )}
            </div>
          </div>
        );

      case "vehicles":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Vehicles</h2>
              <Button onClick={() => setIsAddingVehicle(true)}><Plus className="w-4 h-4 mr-2" /> Add Vehicle</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vehicles.map(v => (
                <Card key={v.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
                        <Car className="w-7 h-7 text-slate-600" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">{v.make} {v.model}</p>
                        <p className="text-slate-500">{v.year} • {v.license_plate}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {vehicles.length === 0 && (
                <Card className="col-span-2"><CardContent className="py-12 text-center">
                  <Car className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No vehicles saved</p>
                </CardContent></Card>
              )}
            </div>
          </div>
        );

      case "payments":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Payment Methods</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paymentMethods.map(pm => (
                <Card key={pm.id}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-14 h-10 bg-gradient-to-r from-slate-800 to-slate-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">{pm.card_type} •••• {pm.last_four}</p>
                      <p className="text-sm text-slate-500">Expires {pm.expiry}</p>
                    </div>
                    {pm.is_default && <Badge className="ml-auto">Default</Badge>}
                  </CardContent>
                </Card>
              ))}
              {paymentMethods.length === 0 && (
                <Card className="col-span-2"><CardContent className="py-12 text-center">
                  <CreditCard className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No payment methods saved</p>
                </CardContent></Card>
              )}
            </div>
          </div>
        );

      case "support":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Support Tickets</h2>
              <Button onClick={() => setIsCreatingTicket(true)}><Plus className="w-4 h-4 mr-2" /> New Ticket</Button>
            </div>
            <div className="space-y-4">
              {tickets.map(ticket => (
                <Card key={ticket.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{ticket.subject}</p>
                        <p className="text-sm text-slate-500">{ticket.id} • {new Date(ticket.created_at).toLocaleDateString()}</p>
                      </div>
                      <Badge className={ticketStatusColors[ticket.status]}>{ticket.status.replace("_", " ")}</Badge>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{ticket.description}</p>
                    {ticket.resolution && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg">
                        <p className="text-sm font-medium text-green-700">Resolution:</p>
                        <p className="text-sm text-green-600">{ticket.resolution}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              {tickets.length === 0 && (
                <Card><CardContent className="py-12 text-center">
                  <MessageSquare className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No support tickets</p>
                </CardContent></Card>
              )}
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Settings</h2>
            
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="w-5 h-5" /> Notifications</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {["Order updates", "Promotions & offers", "Price drop alerts", "Review reminders"].map(item => (
                  <div key={item} className="flex items-center justify-between">
                    <span>{item}</span>
                    <Switch defaultChecked />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Globe className="w-5 h-5" /> Preferences</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Language</span>
                  <select className="border rounded px-3 py-1"><option>English</option><option>العربية</option></select>
                </div>
                <div className="flex items-center justify-between">
                  <span>Dark Mode</span>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5" /> Security</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start">Change Password</Button>
                <Button variant="outline" className="w-full justify-start">Enable Two-Factor Authentication</Button>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardContent className="py-4">
                <Button variant="destructive" className="w-full" onClick={() => base44.auth.logout()}>
                  <LogOut className="w-4 h-4 mr-2" /> Sign Out
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "faq":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Help & FAQ</h2>
            {["orders", "shipping", "returns", "account"].map(category => {
              const categoryFaqs = faqs.filter(f => f.category === category);
              if (categoryFaqs.length === 0) return null;
              return (
                <Card key={category}>
                  <CardHeader><CardTitle className="capitalize">{category}</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    {categoryFaqs.map(faq => (
                      <details key={faq.id} className="group">
                        <summary className="cursor-pointer font-medium py-2 flex items-center justify-between">
                          {faq.question}
                          <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
                        </summary>
                        <p className="text-slate-600 pb-3 pl-4">{faq.answer}</p>
                      </details>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <Card className="sticky top-24">
                <CardContent className="p-4">
                  {/* Profile Summary */}
                  <div className="text-center pb-4 mb-4 border-b">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold mb-3">
                      {user.full_name?.charAt(0) || "U"}
                    </div>
                    <h3 className="font-bold text-lg">{user.full_name}</h3>
                    <p className="text-sm text-slate-500">{user.email}</p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-medium text-amber-600">{user.loyalty_points || 0} points</span>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <nav className="space-y-1">
                    {menuItems.map(item => (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                          activeSection === item.id
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge > 0 && (
                          <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
                        )}
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </aside>

            {/* Mobile Menu Button */}
            <div className="lg:hidden fixed bottom-4 right-4 z-50">
              <Button size="lg" className="rounded-full shadow-lg" onClick={() => setIsMobileMenuOpen(true)}>
                <User className="w-5 h-5" />
              </Button>
            </div>

            {/* Mobile Sidebar */}
            {isMobileMenuOpen && (
              <>
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
                <motion.aside
                  initial={{ x: -280 }}
                  animate={{ x: 0 }}
                  className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 lg:hidden overflow-y-auto"
                >
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-lg">My Account</span>
                      <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                        <XCircle className="w-5 h-5" />
                      </Button>
                    </div>
                    <div className="text-center py-4 border-b mb-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold mb-2">
                        {user.full_name?.charAt(0) || "U"}
                      </div>
                      <h3 className="font-bold">{user.full_name}</h3>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                    <nav className="space-y-1">
                      {menuItems.map(item => (
                        <button
                          key={item.id}
                          onClick={() => { setActiveSection(item.id); setIsMobileMenuOpen(false); }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left ${
                            activeSection === item.id ? "bg-blue-50 text-blue-700 font-medium" : "text-slate-600"
                          }`}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </nav>
                  </div>
                </motion.aside>
              </>
            )}

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              {renderContent()}
            </main>
          </div>
        </div>
      </div>
      <Footer />

      {/* Add Address Dialog */}
      <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add New Address</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Label</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={newAddress.label} onChange={e => setNewAddress({...newAddress, label: e.target.value})}>
                <option>Home</option><option>Work</option><option>Other</option>
              </select>
            </div>
            <div><Label>Street Address</Label><Input value={newAddress.street} onChange={e => setNewAddress({...newAddress, street: e.target.value})} /></div>
            <div><Label>Area</Label><Input value={newAddress.area} onChange={e => setNewAddress({...newAddress, area: e.target.value})} /></div>
            <div><Label>City</Label><Input value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} /></div>
            <div className="flex items-center gap-2"><Switch checked={newAddress.is_default} onCheckedChange={v => setNewAddress({...newAddress, is_default: v})} /><Label>Set as default</Label></div>
          </div>
          <DialogFooter><Button onClick={() => addAddressMutation.mutate(newAddress)}>Save Address</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Vehicle Dialog */}
      <Dialog open={isAddingVehicle} onOpenChange={setIsAddingVehicle}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Vehicle</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Make</Label><Input placeholder="e.g., Toyota" value={newVehicle.make} onChange={e => setNewVehicle({...newVehicle, make: e.target.value})} /></div>
            <div><Label>Model</Label><Input placeholder="e.g., Camry" value={newVehicle.model} onChange={e => setNewVehicle({...newVehicle, model: e.target.value})} /></div>
            <div><Label>Year</Label><Input placeholder="e.g., 2020" value={newVehicle.year} onChange={e => setNewVehicle({...newVehicle, year: e.target.value})} /></div>
            <div><Label>License Plate</Label><Input value={newVehicle.license_plate} onChange={e => setNewVehicle({...newVehicle, license_plate: e.target.value})} /></div>
          </div>
          <DialogFooter><Button onClick={() => addVehicleMutation.mutate(newVehicle)}>Add Vehicle</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Ticket Dialog */}
      <Dialog open={isCreatingTicket} onOpenChange={setIsCreatingTicket}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create Support Ticket</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Subject</Label><Input value={newTicket.subject} onChange={e => setNewTicket({...newTicket, subject: e.target.value})} /></div>
            <div><Label>Category</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={newTicket.category} onChange={e => setNewTicket({...newTicket, category: e.target.value})}>
                <option value="general">General Inquiry</option>
                <option value="order_issue">Order Issue</option>
                <option value="payment">Payment</option>
                <option value="shipping">Shipping</option>
                <option value="product_inquiry">Product Inquiry</option>
              </select>
            </div>
            <div><Label>Description</Label><textarea className="w-full border rounded-md p-2 h-24 mt-1" value={newTicket.description} onChange={e => setNewTicket({...newTicket, description: e.target.value})} /></div>
          </div>
          <DialogFooter><Button onClick={() => createTicketMutation.mutate(newTicket)}>Submit Ticket</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Review Dialog */}
      <Dialog open={isAddingReview} onOpenChange={setIsAddingReview}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Write a Review</DialogTitle>
          </DialogHeader>
          {reviewProduct && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <img src={reviewProduct.images?.[0] || "https://placehold.co/60x60"} className="w-14 h-14 rounded object-cover" alt="" />
                <div>
                  <p className="font-medium">{reviewProduct.name_en}</p>
                  <p className="text-sm text-slate-500">EGP {reviewProduct.price?.toLocaleString()}</p>
                </div>
              </div>
              <div>
                <Label>Rating</Label>
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4,5].map(s => (
                    <button key={s} type="button" onClick={() => setNewReview({...newReview, rating: s})}>
                      <Star className={`w-8 h-8 ${s <= newReview.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div><Label>Title (optional)</Label><Input placeholder="Sum it up..." value={newReview.title} onChange={e => setNewReview({...newReview, title: e.target.value})} /></div>
              <div><Label>Your Review</Label><textarea className="w-full border rounded-md p-2 h-24 mt-1" placeholder="Share your experience..." value={newReview.comment} onChange={e => setNewReview({...newReview, comment: e.target.value})} /></div>
            </div>
          )}
          <DialogFooter><Button onClick={handleAddReview} disabled={!newReview.comment.trim()}>Submit Review</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
