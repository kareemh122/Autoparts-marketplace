import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Package,
  Truck,
  Home,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  CreditCard,
  ArrowLeft,
  Copy,
  Download,
  MessageSquare,
  Star,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { toast } from "sonner";

// Mock order data for demo - matches mock orders
const mockOrdersData = {
  "ORD-2024-001": {
    id: "ORD-2024-001",
    order_number: "ORD-2024-001",
    user_id: "user-1",
    status: "delivered",
    payment_status: "paid",
    payment_method: "visa",
    items: [
      { product_id: "1", product_name: "Premium Ceramic Brake Pads", product_image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600", quantity: 1, unit_price: 699, total_price: 699 },
      { product_id: "10", product_name: "Engine Oil 5W-30 Synthetic", product_image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600", quantity: 2, unit_price: 280, total_price: 560 }
    ],
    subtotal: 1259,
    shipping_amount: 0,
    discount_amount: 0,
    total: 1259,
    shipping_address: { name: "Ahmed Mohamed", phone: "+20 100 123 4567", address: "15 El Tahrir Street", city: "Cairo", area: "Downtown", postal_code: "11511" },
    created_date: "2024-01-20T14:30:00Z",
    shipped_date: "2024-01-21T10:00:00Z",
    delivered_date: "2024-01-23T11:00:00Z",
    tracking_number: "EG1234567890",
    notes: "Please call before delivery"
  },
  "ORD-2024-002": {
    id: "ORD-2024-002",
    order_number: "ORD-2024-002",
    user_id: "user-1",
    status: "shipped",
    payment_status: "paid",
    payment_method: "cash",
    items: [
      { product_id: "15", product_name: "Dash Cam 4K GPS", product_image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600", quantity: 1, unit_price: 999, total_price: 999 }
    ],
    subtotal: 999,
    shipping_amount: 0,
    discount_amount: 0,
    total: 999,
    shipping_address: { name: "Ahmed Mohamed", phone: "+20 100 123 4567", address: "15 El Tahrir Street", city: "Cairo", area: "Downtown", postal_code: "11511" },
    created_date: "2024-01-25T10:00:00Z",
    shipped_date: "2024-01-26T09:00:00Z",
    tracking_number: "EG9876543210"
  },
  "ORD-2024-003": {
    id: "ORD-2024-003",
    order_number: "ORD-2024-003",
    user_id: "user-1",
    status: "processing",
    payment_status: "paid",
    payment_method: "visa",
    items: [
      { product_id: "4", product_name: "Engine Air Filter Performance", product_image: "https://images.unsplash.com/photo-1487754180451-c456f719a1c2?w=600", quantity: 2, unit_price: 180, total_price: 360 },
      { product_id: "11", product_name: "Oil Filter Premium", product_image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=600", quantity: 1, unit_price: 85, total_price: 85 }
    ],
    subtotal: 445,
    shipping_amount: 0,
    discount_amount: 0,
    total: 445,
    shipping_address: { name: "Ahmed Mohamed", phone: "+20 100 123 4567", address: "Smart Village, Building B4", city: "Giza", area: "6th October", postal_code: "12566" },
    created_date: "2024-01-28T16:30:00Z"
  },
  "ORD-2024-004": {
    id: "ORD-2024-004",
    order_number: "ORD-2024-004",
    user_id: "user-1",
    status: "pending",
    payment_status: "pending",
    payment_method: "visa",
    items: [
      { product_id: "13", product_name: "Sport Alloy Wheels 17\"", product_image: "https://images.unsplash.com/photo-1558618047-f4b511dd6333?w=600", quantity: 1, unit_price: 7200, total_price: 7200 }
    ],
    subtotal: 7200,
    shipping_amount: 0,
    discount_amount: 0,
    total: 7200,
    deposit_amount: 1800,
    shipping_address: { name: "Ahmed Mohamed", phone: "+20 100 123 4567", address: "15 El Tahrir Street", city: "Cairo", area: "Downtown", postal_code: "11511" },
    created_date: "2024-01-30T09:00:00Z"
  },
};

export default function OrderDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderId = urlParams.get("id");

  // Use mock data for demo
  const order = mockOrdersData[orderId];

  const statusSteps = [
    { status: "pending", icon: Clock, label: "Order Placed", description: "Order received" },
    { status: "processing", icon: Package, label: "Processing", description: "Preparing your order" },
    { status: "shipped", icon: Truck, label: "Shipped", description: "On the way" },
    { status: "delivered", icon: Home, label: "Delivered", description: "Order completed" },
  ];

  const getCurrentStep = () => {
    const statusOrder = ["pending", "processing", "shipped", "delivered"];
    if (order?.status === "cancelled") return -1;
    return statusOrder.indexOf(order?.status || "pending");
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-slate-300 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Order not found</h2>
          <p className="text-slate-600 mb-6">The order you're looking for doesn't exist or has been removed.</p>
          <Link to={createPageUrl("Account")}>
            <Button>View My Orders</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const currentStep = getCurrentStep();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Link to={createPageUrl("Account")}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Button>
        </Link>

        <AnimatedSection>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-slate-800">
                  Order {order.order_number}
                </h1>
                <button 
                  onClick={() => copyToClipboard(order.order_number)}
                  className="p-1 hover:bg-slate-100 rounded"
                >
                  <Copy className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <p className="text-slate-600">
                Placed on {new Date(order.created_date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge
                className={
                  order.status === "delivered"
                    ? "bg-green-500"
                    : order.status === "shipped"
                      ? "bg-purple-500"
                      : order.status === "processing"
                        ? "bg-blue-500"
                        : order.status === "cancelled"
                          ? "bg-red-500"
                          : "bg-amber-500"
                }
              >
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
              <Badge variant={order.payment_status === "paid" ? "default" : "secondary"}>
                {order.payment_status === "paid" ? "Paid" : "Payment Pending"}
              </Badge>
            </div>
          </div>
        </AnimatedSection>

        {/* Order Tracking Timeline */}
        {order.status !== "cancelled" && (
          <AnimatedSection delay={0.1} className="mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Order Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between relative">
                  {/* Progress Line */}
                  <div className="absolute top-5 left-0 right-0 h-1 bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStep / 3) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-blue-600"
                    />
                  </div>

                  {statusSteps.map((step, i) => (
                    <div
                      key={i}
                      className="relative z-10 flex flex-col items-center flex-1"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          i <= currentStep
                            ? "bg-blue-600 text-white"
                            : "bg-white border-2 border-slate-200 text-slate-400"
                        }`}
                      >
                        {i < currentStep ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <step.icon className="w-5 h-5" />
                        )}
                      </motion.div>
                      <span
                        className={`mt-2 text-sm font-medium ${i <= currentStep ? "text-blue-600" : "text-slate-400"}`}
                      >
                        {step.label}
                      </span>
                      <span className="text-xs text-slate-500 hidden sm:block">
                        {step.description}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tracking Number */}
                {order.tracking_number && (
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Tracking Number</p>
                      <p className="font-mono font-medium">{order.tracking_number}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => copyToClipboard(order.tracking_number)}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </AnimatedSection>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection delay={0.2}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Order Items ({order.items?.length || 0})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items?.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <img
                          src={item.product_image || "https://via.placeholder.com/80"}
                          alt={item.product_name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <Link 
                            to={`${createPageUrl("ProductDetail")}?id=${item.product_id}`}
                            className="font-semibold text-slate-800 hover:text-blue-600"
                          >
                            {item.product_name}
                          </Link>
                          <p className="text-sm text-slate-500">
                            Qty: {item.quantity} × EGP {item.unit_price?.toLocaleString()}
                          </p>
                          {order.status === "delivered" && (
                            <Link 
                              to={`${createPageUrl("ProductDetail")}?id=${item.product_id}`}
                              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline mt-1"
                            >
                              <Star className="w-3 h-3" />
                              Write a Review
                            </Link>
                          )}
                        </div>
                        <p className="font-bold text-blue-600">
                          EGP {item.total_price?.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-semibold text-slate-800">
                      {order.shipping_address?.name}
                    </p>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-4 h-4" />
                      {order.shipping_address?.phone}
                    </div>
                    <p className="text-slate-600">
                      {order.shipping_address?.address}
                    </p>
                    <p className="text-slate-600">
                      {order.shipping_address?.area}, {order.shipping_address?.city} {order.shipping_address?.postal_code}
                    </p>
                  </div>
                  {order.notes && (
                    <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <p className="text-sm text-amber-800">
                        <strong>Note:</strong> {order.notes}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <AnimatedSection delay={0.2}>
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span>EGP {order.subtotal?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span className={order.shipping_amount === 0 ? "text-green-600" : ""}>
                      {order.shipping_amount === 0 ? "Free" : `EGP ${order.shipping_amount}`}
                    </span>
                  </div>
                  {order.discount_amount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-EGP {order.discount_amount?.toLocaleString()}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>EGP {order.total?.toLocaleString()}</span>
                  </div>
                  {order.deposit_amount && (
                    <div className="flex justify-between text-blue-600">
                      <span>Deposit (25%)</span>
                      <span>EGP {order.deposit_amount?.toLocaleString()}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="capitalize font-medium">{order.payment_method}</span>
                    </div>
                    <Badge
                      variant={order.payment_status === "paid" ? "default" : "secondary"}
                      className={order.payment_status === "paid" ? "bg-green-600" : ""}
                    >
                      {order.payment_status === "paid" ? "Payment Confirmed" : "Payment Pending"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Action Buttons */}
            <AnimatedSection delay={0.4}>
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Invoice
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
