import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  AlertCircle,
  Star,
  ShoppingBag,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function AdminDashboard() {
  const { data: orders = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => base44.entities.Order.list("-created_date", 100),
  });

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => base44.entities.Product.list("id", 1000),
  });

  const { data: users = [] } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => base44.entities.User.list("id", 1000),
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: () => base44.entities.Review.list("-created_date", 100),
  });

  const today = new Date().toDateString();
  const todayOrders = orders.filter(
    (o) => new Date(o.created_date).toDateString() === today,
  );
  const todayRevenue = todayOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const lowStockProducts = products.filter(
    (p) => p.quantity <= p.low_stock_threshold && p.quantity > 0,
  ).length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingReviews = reviews.filter((r) => !r.is_approved).length;

  const stats = [
    {
      title: "Revenue Today",
      value: `EGP ${todayRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-green-500",
      change: "+12%",
    },
    {
      title: "Orders Today",
      value: todayOrders.length,
      icon: ShoppingCart,
      color: "bg-blue-500",
      change: "+8%",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Package,
      color: "bg-orange-500",
    },
    {
      title: "Total Customers",
      value: users.length,
      icon: Users,
      color: "bg-purple-500",
      change: "+5%",
    },
    {
      title: "Low Stock Alert",
      value: lowStockProducts,
      icon: AlertCircle,
      color: "bg-red-500",
    },
    {
      title: "Pending Reviews",
      value: pendingReviews,
      icon: Star,
      color: "bg-amber-500",
    },
    {
      title: "Total Products",
      value: products.length,
      icon: ShoppingBag,
      color: "bg-indigo-500",
    },
    {
      title: "Total Revenue",
      value: `EGP ${totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-teal-500",
      change: "+24%",
    },
  ];

  const recentOrders = orders.slice(0, 5);
  const topProducts = [...products]
    .sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0))
    .slice(0, 5);

  return (
    <AdminLayout>
      <div className="p-6">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
          <p className="text-slate-600 mb-8">
            Welcome back! Here's what's happening today.
          </p>
        </AnimatedSection>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          staggerDelay={0.05}
        >
          {stats.map((stat, index) => (
            <StaggerItem key={index}>
              <motion.div whileHover={{ y: -4 }}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-slate-800 mt-2">
                          {stat.value}
                        </p>
                        {stat.change && (
                          <p className="text-sm text-green-600 mt-1">
                            {stat.change} vs yesterday
                          </p>
                        )}
                      </div>
                      <div
                        className={`w-12 h-12 rounded-xl ${stat.color} bg-opacity-10 flex items-center justify-center`}
                      >
                        <stat.icon
                          className={`w-6 h-6 ${stat.color.replace("bg-", "text-")}`}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid lg:grid-cols-2 gap-8">
          <AnimatedSection delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-slate-800">
                          {order.order_number}
                        </p>
                        <p className="text-sm text-slate-500">
                          {new Date(order.created_date).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-800">
                          EGP {order.total?.toLocaleString()}
                        </p>
                        <Badge variant="outline" className="capitalize text-xs">
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product) => (
                    <div key={product.id} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg overflow-hidden">
                        <img
                          src={
                            product.images?.[0] ||
                            "https://via.placeholder.com/60"
                          }
                          alt={product.name_en}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800 truncate">
                          {product.name_en}
                        </p>
                        <p className="text-sm text-slate-500">
                          Sold: {product.sold_count || 0}
                        </p>
                      </div>
                      <p className="font-bold text-blue-600">
                        EGP{" "}
                        {(
                          product.sale_price || product.price
                        )?.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </AdminLayout>
  );
}
