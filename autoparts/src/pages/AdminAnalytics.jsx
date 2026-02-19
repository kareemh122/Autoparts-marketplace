import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import {
  TrendingUp,
  Calendar,
  Download,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowUp,
  ArrowDown,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("7days");

  const { data: orders = [] } = useQuery({
    queryKey: ["analytics-orders"],
    queryFn: () => base44.entities.Order.list("-created_date", 1000),
  });

  const { data: products = [] } = useQuery({
    queryKey: ["analytics-products"],
    queryFn: () => base44.entities.Product.list("id", 1000),
  });

  const { data: users = [] } = useQuery({
    queryKey: ["analytics-users"],
    queryFn: () => base44.entities.User.list("-created_date", 1000),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["analytics-categories"],
    queryFn: () => base44.entities.Category.list("id", 100),
  });

  // Analytics calculations
  const analytics = useMemo(() => {
    const now = new Date();
    const daysAgo =
      timeRange === "7days" ? 7 : timeRange === "30days" ? 30 : 90;
    const startDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);

    const recentOrders = orders.filter(
      (o) => new Date(o.created_date) >= startDate,
    );
    const totalRevenue = recentOrders.reduce(
      (sum, o) => sum + (o.total || 0),
      0,
    );
    const avgOrderValue =
      recentOrders.length > 0 ? totalRevenue / recentOrders.length : 0;

    // Revenue by day
    const revenueByDay = [];
    for (let i = daysAgo - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));
      const dayOrders = orders.filter((o) => {
        const orderDate = new Date(o.created_date);
        return orderDate >= dayStart && orderDate <= dayEnd;
      });
      revenueByDay.push({
        date: dayStart.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        revenue: dayOrders.reduce((sum, o) => sum + (o.total || 0), 0),
        orders: dayOrders.length,
      });
    }

    // Category distribution
    const categoryRevenue = categories
      .map((cat) => {
        const categoryProducts = products.filter(
          (p) => p.category_id === cat.id,
        );
        const productIds = categoryProducts.map((p) => p.id);
        const categoryOrders = orders.filter((o) =>
          o.items?.some((item) => productIds.includes(item.product_id)),
        );
        const revenue = categoryOrders.reduce(
          (sum, o) => sum + (o.total || 0),
          0,
        );
        return {
          name: cat.name_en,
          value: revenue,
          products: categoryProducts.length,
        };
      })
      .filter((c) => c.value > 0)
      .sort((a, b) => b.value - a.value);

    // Order status distribution
    const statusDistribution = [
      {
        name: "Pending",
        value: orders.filter((o) => o.status === "pending").length,
        color: "#f59e0b",
      },
      {
        name: "Processing",
        value: orders.filter((o) => o.status === "processing").length,
        color: "#3b82f6",
      },
      {
        name: "Shipped",
        value: orders.filter((o) => o.status === "shipped").length,
        color: "#8b5cf6",
      },
      {
        name: "Delivered",
        value: orders.filter((o) => o.status === "delivered").length,
        color: "#10b981",
      },
      {
        name: "Cancelled",
        value: orders.filter((o) => o.status === "cancelled").length,
        color: "#ef4444",
      },
    ];

    // Customer growth
    const customerGrowth = [];
    for (let i = daysAgo - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayUsers = users.filter((u) => new Date(u.created_date) <= date);
      customerGrowth.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        customers: dayUsers.length,
      });
    }

    return {
      totalRevenue,
      avgOrderValue,
      revenueByDay,
      categoryRevenue,
      statusDistribution,
      customerGrowth,
    };
  }, [orders, products, users, categories, timeRange]);

  const topProducts = [...products]
    .sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0))
    .slice(0, 10);

  const COLORS = [
    "#3b82f6",
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <AnimatedSection>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Analytics & Reports
              </h1>
              <p className="text-slate-600">Comprehensive business insights</p>
            </div>
            <div className="flex gap-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Key Metrics */}
        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          staggerDelay={0.05}
        >
          {[
            {
              title: "Total Revenue",
              value: `EGP ${analytics.totalRevenue.toLocaleString()}`,
              icon: DollarSign,
              color: "text-green-600",
              bg: "bg-green-100",
            },
            {
              title: "Avg Order Value",
              value: `EGP ${Math.round(analytics.avgOrderValue).toLocaleString()}`,
              icon: ShoppingCart,
              color: "text-blue-600",
              bg: "bg-blue-100",
            },
            {
              title: "Total Orders",
              value: orders.length,
              icon: Package,
              color: "text-purple-600",
              bg: "bg-purple-100",
            },
            {
              title: "Total Customers",
              value: users.length,
              icon: Users,
              color: "text-amber-600",
              bg: "bg-amber-100",
            },
          ].map((metric, i) => (
            <StaggerItem key={i}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{metric.title}</p>
                      <p className="text-2xl font-bold text-slate-800 mt-2">
                        {metric.value}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-xl ${metric.bg} flex items-center justify-center`}
                    >
                      <metric.icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Tabs defaultValue="revenue" className="space-y-6">
          <TabsList>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
          </TabsList>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <AnimatedSection>
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={analytics.revenueByDay}>
                      <defs>
                        <linearGradient
                          id="colorRevenue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#3b82f6"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#3b82f6"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => [
                          `EGP ${value.toLocaleString()}`,
                          "Revenue",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </AnimatedSection>

            <div className="grid lg:grid-cols-2 gap-6">
              <AnimatedSection delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue by Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={analytics.categoryRevenue.slice(0, 6)}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {analytics.categoryRevenue
                            .slice(0, 6)
                            .map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => `EGP ${value.toLocaleString()}`}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle>Top Revenue Categories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analytics.categoryRevenue.slice(0, 5).map((cat, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: COLORS[i] }}
                            />
                            <span className="font-medium text-slate-700">
                              {cat.name}
                            </span>
                          </div>
                          <span className="font-bold text-slate-800">
                            EGP {cat.value.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <AnimatedSection>
                <Card>
                  <CardHeader>
                    <CardTitle>Orders Over Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={analytics.revenueByDay}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="orders"
                          stroke="#3b82f6"
                          strokeWidth={2}
                          dot={{ fill: "#3b82f6" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>Order Status Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={analytics.statusDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}`}
                          outerRadius={100}
                          dataKey="value"
                        >
                          {analytics.statusDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.2}>
              <Card>
                <CardHeader>
                  <CardTitle>Average Order Value Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart
                      data={analytics.revenueByDay.map((d) => ({
                        ...d,
                        avg:
                          d.orders > 0 ? Math.round(d.revenue / d.orders) : 0,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip
                        formatter={(value) => `EGP ${value.toLocaleString()}`}
                      />
                      <Bar dataKey="avg" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </AnimatedSection>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <AnimatedSection>
                <Card>
                  <CardHeader>
                    <CardTitle>Top 10 Best Sellers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {topProducts.map((product, i) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                        >
                          <span className="text-lg font-bold text-slate-400 w-6">
                            {i + 1}
                          </span>
                          <img
                            src={
                              product.images?.[0] ||
                              "https://via.placeholder.com/50"
                            }
                            alt={product.name_en}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-slate-800 line-clamp-1">
                              {product.name_en}
                            </p>
                            <p className="text-sm text-slate-500">
                              {product.sold_count || 0} sold
                            </p>
                          </div>
                          <p className="font-bold text-blue-600">
                            EGP{" "}
                            {(
                              (product.sale_price || product.price) *
                              (product.sold_count || 0)
                            ).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>Product Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart
                        data={topProducts.slice(0, 8)}
                        layout="horizontal"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis type="number" stroke="#64748b" fontSize={12} />
                        <YAxis
                          type="category"
                          dataKey="name_en"
                          stroke="#64748b"
                          fontSize={10}
                          width={100}
                        />
                        <Tooltip />
                        <Bar
                          dataKey="sold_count"
                          fill="#3b82f6"
                          radius={[0, 8, 8, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.2}>
              <Card>
                <CardHeader>
                  <CardTitle>Stock Status Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-green-50 rounded-xl text-center">
                      <p className="text-3xl font-bold text-green-600">
                        {
                          products.filter(
                            (p) => p.quantity > p.low_stock_threshold,
                          ).length
                        }
                      </p>
                      <p className="text-sm text-green-700">In Stock</p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-xl text-center">
                      <p className="text-3xl font-bold text-amber-600">
                        {
                          products.filter(
                            (p) =>
                              p.quantity > 0 &&
                              p.quantity <= p.low_stock_threshold,
                          ).length
                        }
                      </p>
                      <p className="text-sm text-amber-700">Low Stock</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-xl text-center">
                      <p className="text-3xl font-bold text-red-600">
                        {products.filter((p) => p.quantity === 0).length}
                      </p>
                      <p className="text-sm text-red-700">Out of Stock</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <AnimatedSection>
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={analytics.customerGrowth}>
                        <defs>
                          <linearGradient
                            id="colorCustomers"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#8b5cf6"
                              stopOpacity={0.3}
                            />
                            <stop
                              offset="95%"
                              stopColor="#8b5cf6"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="customers"
                          stroke="#8b5cf6"
                          fillOpacity={1}
                          fill="url(#colorCustomers)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between p-4 bg-slate-50 rounded-lg">
                        <span className="text-slate-600">
                          New Customers (7 days)
                        </span>
                        <span className="font-bold text-green-600">
                          {
                            users.filter(
                              (u) =>
                                new Date(u.created_date) >=
                                new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                            ).length
                          }
                        </span>
                      </div>
                      <div className="flex justify-between p-4 bg-slate-50 rounded-lg">
                        <span className="text-slate-600">Repeat Customers</span>
                        <span className="font-bold text-blue-600">
                          {
                            users.filter(
                              (u) =>
                                orders.filter((o) => o.user_id === u.id)
                                  .length > 1,
                            ).length
                          }
                        </span>
                      </div>
                      <div className="flex justify-between p-4 bg-slate-50 rounded-lg">
                        <span className="text-slate-600">
                          Avg Orders per Customer
                        </span>
                        <span className="font-bold text-purple-600">
                          {users.length > 0
                            ? (orders.length / users.length).toFixed(1)
                            : 0}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
