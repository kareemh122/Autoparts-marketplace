import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  CheckCircle,
  Package,
  Truck,
  Home,
  ArrowRight,
  Copy,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function OrderConfirmation() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderNumber = urlParams.get("order");

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderNumber],
    queryFn: () =>
      base44.entities.Order.filter({ order_number: orderNumber }).then(
        (res) => res[0],
      ),
    enabled: !!orderNumber,
  });

  const copyOrderNumber = () => {
    navigator.clipboard.writeText(orderNumber);
    toast.success("Order number copied!");
  };

  const steps = [
    { icon: CheckCircle, label: "Order Placed", complete: true },
    {
      icon: Package,
      label: "Processing",
      complete: order?.status !== "pending",
    },
    {
      icon: Truck,
      label: "Shipped",
      complete: order?.status === "shipped" || order?.status === "delivered",
    },
    { icon: Home, label: "Delivered", complete: order?.status === "delivered" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="animate-pulse">
            <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-6" />
            <div className="h-8 bg-slate-200 rounded w-1/2 mx-auto mb-4" />
            <div className="h-4 bg-slate-200 rounded w-1/3 mx-auto" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Success Header */}
        <AnimatedSection className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
          >
            <CheckCircle className="w-14 h-14 text-green-600" />
          </motion.div>

          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-slate-600 mb-4">Thank you for your purchase</p>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
            <span className="text-slate-600">Order Number:</span>
            <span className="font-mono font-bold text-slate-800">
              {orderNumber}
            </span>
            <button
              onClick={copyOrderNumber}
              className="text-blue-600 hover:text-blue-700"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </AnimatedSection>

        {/* Order Progress */}
        <AnimatedSection
          delay={0.1}
          className="bg-white rounded-2xl p-8 mb-8 border border-slate-100"
        >
          <h2 className="text-lg font-bold text-slate-800 mb-6">
            Order Status
          </h2>

          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-1 bg-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width:
                    order?.status === "pending"
                      ? "0%"
                      : order?.status === "processing"
                        ? "33%"
                        : order?.status === "shipped"
                          ? "66%"
                          : "100%",
                }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-green-500"
              />
            </div>

            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.complete
                      ? "bg-green-500 text-white"
                      : "bg-white border-2 border-slate-200 text-slate-400"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </motion.div>
                <span
                  className={`mt-2 text-sm ${step.complete ? "text-green-600 font-medium" : "text-slate-400"}`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Order Details */}
        {order && (
          <AnimatedSection
            delay={0.2}
            className="bg-white rounded-2xl p-8 mb-8 border border-slate-100"
          >
            <h2 className="text-lg font-bold text-slate-800 mb-6">
              Order Details
            </h2>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {order.items?.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img
                    src={item.product_image || "https://via.placeholder.com/60"}
                    alt={item.product_name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">
                      {item.product_name}
                    </p>
                    <p className="text-sm text-slate-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    EGP {item.total_price?.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>EGP {order.subtotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>
                  {order.shipping_amount === 0
                    ? "Free"
                    : `EGP ${order.shipping_amount}`}
                </span>
              </div>
              <div className="flex justify-between text-xl font-bold text-slate-800 pt-2 border-t">
                <span>Total</span>
                <span>EGP {order.total?.toLocaleString()}</span>
              </div>
            </div>

            {/* Payment Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <div className="flex justify-between text-blue-800">
                <span>Deposit Paid (25%)</span>
                <span className="font-bold">
                  EGP {order.deposit_amount?.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-blue-600 text-sm mt-1">
                <span>Remaining on Delivery</span>
                <span>EGP {order.remaining_amount?.toLocaleString()}</span>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Shipping Address */}
        {order?.shipping_address && (
          <AnimatedSection
            delay={0.3}
            className="bg-white rounded-2xl p-8 mb-8 border border-slate-100"
          >
            <h2 className="text-lg font-bold text-slate-800 mb-4">
              Shipping Address
            </h2>
            <p className="text-slate-600">{order.shipping_address.name}</p>
            <p className="text-slate-600">{order.shipping_address.phone}</p>
            <p className="text-slate-600">{order.shipping_address.address}</p>
            <p className="text-slate-600">
              {order.shipping_address.city} {order.shipping_address.postal_code}
            </p>
          </AnimatedSection>
        )}

        {/* Need Help */}
        <AnimatedSection
          delay={0.4}
          className="bg-slate-100 rounded-2xl p-8 text-center"
        >
          <h2 className="text-lg font-bold text-slate-800 mb-4">Need Help?</h2>
          <p className="text-slate-600 mb-6">
            Our support team is here to assist you
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+201234567890"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Phone className="w-4 h-4" />
              +20 123 456 7890
            </a>
            <a
              href="mailto:support@autoparts.eg"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Mail className="w-4 h-4" />
              support@autoparts.eg
            </a>
          </div>
        </AnimatedSection>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link to={createPageUrl("Orders")}>
            <Button variant="outline">View All Orders</Button>
          </Link>
          <Link to={createPageUrl("Products")}>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Continue Shopping
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
