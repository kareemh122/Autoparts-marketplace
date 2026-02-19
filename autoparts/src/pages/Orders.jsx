import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Package,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  ChevronRight,
  ShoppingBag,
  Calendar,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

const statusConfig = {
  pending: {
    icon: Clock,
    color: "bg-yellow-100 text-yellow-800",
    label: "Pending",
  },
  processing: {
    icon: Package,
    color: "bg-blue-100 text-blue-800",
    label: "Processing",
  },
  shipped: {
    icon: Truck,
    color: "bg-purple-100 text-purple-800",
    label: "Shipped",
  },
  delivered: {
    icon: CheckCircle,
    color: "bg-green-100 text-green-800",
    label: "Delivered",
  },
  cancelled: {
    icon: XCircle,
    color: "bg-red-100 text-red-800",
    label: "Cancelled",
  },
};

export default function Orders() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) {
          return base44.entities.Order.filter(
            { user_id: user.id },
            "-created_date",
            50,
          );
        }
      } catch {
        return [];
      }
      return [];
    },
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header cartCount={cartItems.length} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">My Orders</h1>
          <p className="text-slate-600 mb-8">Track and manage your orders</p>
        </AnimatedSection>

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                <div className="h-6 bg-slate-200 rounded w-1/4 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <AnimatedSection className="text-center py-20 bg-white rounded-2xl">
            <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              No orders yet
            </h2>
            <p className="text-slate-600 mb-6">
              Start shopping to see your orders here
            </p>
            <Link to={createPageUrl("Products")}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Browse Products
              </Button>
            </Link>
          </AnimatedSection>
        ) : (
          <StaggerContainer className="space-y-4" staggerDelay={0.05}>
            {orders.map((order) => {
              const status = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = status.icon;

              return (
                <StaggerItem key={order.id}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-slate-800">
                            {order.order_number}
                          </h3>
                          <Badge className={status.color}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(order.created_date).toLocaleDateString()}
                          </span>
                          {order.shipping_address?.city && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {order.shipping_address.city}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-800">
                          EGP {order.total?.toLocaleString()}
                        </p>
                        <p className="text-sm text-slate-500">
                          {order.items?.length || 0} items
                        </p>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="flex items-center gap-3 py-4 border-t border-slate-100">
                      <div className="flex -space-x-3">
                        {order.items?.slice(0, 3).map((item, i) => (
                          <div
                            key={i}
                            className="w-12 h-12 rounded-lg border-2 border-white bg-slate-100 overflow-hidden"
                          >
                            <img
                              src={
                                item.product_image ||
                                "https://via.placeholder.com/60"
                              }
                              alt={item.product_name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                        {order.items?.length > 3 && (
                          <div className="w-12 h-12 rounded-lg border-2 border-white bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <p className="text-sm text-slate-600 line-clamp-1">
                          {order.items
                            ?.map((item) => item.product_name)
                            .join(", ")}
                        </p>
                      </div>

                      <Link
                        to={`${createPageUrl("OrderDetail")}?id=${order.id}`}
                      >
                        <Button variant="outline" size="sm">
                          View Details
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>

                    {/* Payment Status */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500">Payment:</span>
                        <Badge
                          variant="outline"
                          className={
                            order.payment_status === "paid"
                              ? "text-green-600 border-green-200"
                              : order.payment_status === "partial"
                                ? "text-amber-600 border-amber-200"
                                : "text-slate-600 border-slate-200"
                          }
                        >
                          {order.payment_status === "partial"
                            ? `Deposit Paid (EGP ${order.deposit_amount?.toLocaleString()})`
                            : order.payment_status?.charAt(0).toUpperCase() +
                              order.payment_status?.slice(1)}
                        </Badge>
                      </div>
                      {order.payment_status === "partial" && (
                        <span className="text-slate-500">
                          Remaining: EGP{" "}
                          {order.remaining_amount?.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
