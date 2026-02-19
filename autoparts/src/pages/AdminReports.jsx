import React, { useState, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import {
  Download, Filter, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package, Calendar, FileText, PieChart, BarChart3, Activity, RefreshCw, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminReports() {
  const [dateRange, setDateRange] = useState("30days");
  const [reportType, setReportType] = useState("overview");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch all data
  const { data: orders = [] } = useQuery({ queryKey: ["report-orders"], queryFn: () => base44.entities.Order.list("-created_at", 1000) });
  const { data: customers = [] } = useQuery({ queryKey: ["report-customers"], queryFn: () => base44.entities.Customer.list() });
  const { data: products = [] } = useQuery({ queryKey: ["report-products"], queryFn: () => base44.entities.Product.list() });
  const { data: auditLogs = [] } = useQuery({ queryKey: ["report-audit"], queryFn: () => base44.entities.AuditLog.list("-timestamp", 500) });
  const { data: tickets = [] } = useQuery({ queryKey: ["report-tickets"], queryFn: () => base44.entities.Ticket.list() });
  const { data: reviews = [] } = useQuery({ queryKey: ["report-reviews"], queryFn: () => base44.entities.Review.list() });
  const { data: categories = [] } = useQuery({ queryKey: ["report-categories"], queryFn: () => base44.entities.Category.list() });

  // Calculate date filter
  const getDateFilter = () => {
    const now = new Date();
    switch (dateRange) {
      case "7days": return new Date(now - 7 * 24 * 60 * 60 * 1000);
      case "30days": return new Date(now - 30 * 24 * 60 * 60 * 1000);
      case "90days": return new Date(now - 90 * 24 * 60 * 60 * 1000);
      case "year": return new Date(now - 365 * 24 * 60 * 60 * 1000);
      default: return new Date(0);
    }
  };

  // Filtered data based on date
  const filteredOrders = useMemo(() => {
    const cutoff = getDateFilter();
    return orders.filter(o => new Date(o.created_at) >= cutoff);
  }, [orders, dateRange]);

  // Compute stats
  const stats = useMemo(() => {
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const avgOrderValue = filteredOrders.length ? totalRevenue / filteredOrders.length : 0;
    const completedOrders = filteredOrders.filter(o => o.status === "delivered").length;
    const pendingOrders = filteredOrders.filter(o => o.status === "pending").length;
    const cancelledOrders = filteredOrders.filter(o => o.status === "cancelled").length;

    // Previous period comparison
    const cutoff = getDateFilter();
    const periodLength = Date.now() - cutoff.getTime();
    const prevCutoff = new Date(cutoff.getTime() - periodLength);
    const prevOrders = orders.filter(o => {
      const d = new Date(o.created_at);
      return d >= prevCutoff && d < cutoff;
    });
    const prevRevenue = prevOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const revenueChange = prevRevenue ? ((totalRevenue - prevRevenue) / prevRevenue * 100).toFixed(1) : 0;

    return {
      totalRevenue,
      avgOrderValue,
      totalOrders: filteredOrders.length,
      completedOrders,
      pendingOrders,
      cancelledOrders,
      revenueChange: parseFloat(revenueChange),
      totalCustomers: customers.length,
      activeCustomers: customers.filter(c => c.status === "active").length,
      totalProducts: products.length,
      lowStockProducts: products.filter(p => (p.stock || 0) < 10).length,
      openTickets: tickets.filter(t => t.status === "open").length,
      avgRating: reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0,
    };
  }, [filteredOrders, customers, products, tickets, reviews, orders, dateRange]);

  // Order status distribution
  const orderStatusData = useMemo(() => {
    const statusCounts = { pending: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 };
    filteredOrders.forEach(o => { if (statusCounts[o.status] !== undefined) statusCounts[o.status]++; });
    return Object.entries(statusCounts).map(([status, count]) => ({ status, count, percentage: filteredOrders.length ? (count / filteredOrders.length * 100).toFixed(1) : 0 }));
  }, [filteredOrders]);

  // Top products by sales
  const topProducts = useMemo(() => {
    const productSales = {};
    filteredOrders.forEach(order => {
      (order.items || []).forEach(item => {
        if (!productSales[item.product_id]) {
          productSales[item.product_id] = { id: item.product_id, name: item.name || "Product", quantity: 0, revenue: 0 };
        }
        productSales[item.product_id].quantity += item.quantity || 1;
        productSales[item.product_id].revenue += (item.price || 0) * (item.quantity || 1);
      });
    });
    return Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 10);
  }, [filteredOrders]);

  // Revenue by day
  const dailyRevenue = useMemo(() => {
    const revenueByDay = {};
    filteredOrders.forEach(order => {
      const day = new Date(order.created_at).toLocaleDateString();
      revenueByDay[day] = (revenueByDay[day] || 0) + (order.total || 0);
    });
    return Object.entries(revenueByDay).slice(-7).map(([date, revenue]) => ({ date, revenue }));
  }, [filteredOrders]);

  // Customer segments
  const customerSegments = useMemo(() => {
    return [
      { name: "Active", count: customers.filter(c => c.status === "active").length, color: "bg-green-500" },
      { name: "Inactive", count: customers.filter(c => c.status === "inactive").length, color: "bg-yellow-500" },
      { name: "Banned", count: customers.filter(c => c.status === "banned").length, color: "bg-red-500" },
    ];
  }, [customers]);

  // Export function
  const handleExport = (type) => {
    let content = "";
    let filename = `report_${reportType}_${new Date().toISOString().split("T")[0]}`;

    if (type === "csv") {
      if (reportType === "orders") {
        content = "Order ID,Date,Status,Items,Total\n";
        filteredOrders.forEach(o => {
          content += `${o.id},${new Date(o.created_at).toLocaleDateString()},${o.status},${o.items?.length || 0},${o.total}\n`;
        });
      } else if (reportType === "customers") {
        content = "ID,Name,Email,Status,Orders,Spent\n";
        customers.forEach(c => {
          content += `${c.id},${c.name},${c.email},${c.status},${c.orders_count},${c.total_spent}\n`;
        });
      } else if (reportType === "products") {
        content = "ID,Name,Category,Price,Stock,Status\n";
        products.forEach(p => {
          content += `${p.id},${p.name_en},${p.category_id},${p.price},${p.stock},${p.is_active ? "Active" : "Inactive"}\n`;
        });
      } else if (reportType === "audit") {
        content = "Timestamp,User,Action,Details\n";
        auditLogs.forEach(l => {
          content += `${l.timestamp},${l.user_name},${l.action},"${l.details}"\n`;
        });
      }
      filename += ".csv";
    }

    const blob = new Blob([content], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Reports & Analytics</h1>
            <p className="text-slate-600">Comprehensive business insights and data export</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="border rounded-lg px-3 py-2" value={dateRange} onChange={e => setDateRange(e.target.value)}>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="year">Last Year</option>
              <option value="all">All Time</option>
            </select>
            <Button variant="outline" onClick={() => handleExport("csv")}>
              <Download className="w-4 h-4 mr-2" /> Export CSV
            </Button>
          </div>
        </div>

        {/* Report Type Tabs */}
        <Tabs value={reportType} onValueChange={setReportType}>
          <TabsList className="grid grid-cols-5 w-full max-w-2xl">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm opacity-80">Total Revenue</p>
                      <p className="text-3xl font-bold mt-1">EGP {(stats.totalRevenue / 1000).toFixed(0)}K</p>
                      <div className="flex items-center gap-1 mt-2">
                        {stats.revenueChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        <span className="text-sm">{stats.revenueChange >= 0 ? "+" : ""}{stats.revenueChange}%</span>
                      </div>
                    </div>
                    <DollarSign className="w-10 h-10 opacity-50" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-slate-500">Total Orders</p>
                      <p className="text-3xl font-bold mt-1">{stats.totalOrders}</p>
                      <p className="text-sm text-green-600 mt-2">{stats.completedOrders} delivered</p>
                    </div>
                    <ShoppingCart className="w-10 h-10 text-purple-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-slate-500">Avg Order Value</p>
                      <p className="text-3xl font-bold mt-1">EGP {stats.avgOrderValue.toFixed(0)}</p>
                      <p className="text-sm text-slate-500 mt-2">per order</p>
                    </div>
                    <Activity className="w-10 h-10 text-green-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-slate-500">Active Customers</p>
                      <p className="text-3xl font-bold mt-1">{stats.activeCustomers}</p>
                      <p className="text-sm text-slate-500 mt-2">of {stats.totalCustomers} total</p>
                    </div>
                    <Users className="w-10 h-10 text-blue-500 opacity-50" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Order Status Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><PieChart className="w-5 h-5" /> Order Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {orderStatusData.map(item => (
                      <div key={item.status} className="flex items-center gap-3">
                        <Badge className={`${statusColors[item.status]} w-24 justify-center capitalize`}>{item.status}</Badge>
                        <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${item.status === "delivered" ? "bg-green-500" : item.status === "cancelled" ? "bg-red-500" : "bg-blue-500"}`} style={{ width: `${item.percentage}%` }} />
                        </div>
                        <span className="text-sm font-medium w-12 text-right">{item.count}</span>
                        <span className="text-sm text-slate-500 w-12 text-right">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Daily Revenue */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Daily Revenue (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-2 h-40">
                    {dailyRevenue.map((day, i) => {
                      const maxRev = Math.max(...dailyRevenue.map(d => d.revenue));
                      const height = maxRev ? (day.revenue / maxRev * 100) : 0;
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-xs text-slate-500">EGP {(day.revenue / 1000).toFixed(0)}K</span>
                          <div className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t" style={{ height: `${height}%`, minHeight: "4px" }} />
                          <span className="text-xs text-slate-500">{day.date.split("/").slice(0, 2).join("/")}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Products */}
            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">#</th>
                        <th className="text-left p-3 text-sm font-semibold">Product</th>
                        <th className="text-left p-3 text-sm font-semibold">Units Sold</th>
                        <th className="text-left p-3 text-sm font-semibold">Revenue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topProducts.map((product, i) => (
                        <tr key={product.id} className="border-b">
                          <td className="p-3 font-medium">{i + 1}</td>
                          <td className="p-3">{product.name}</td>
                          <td className="p-3"><Badge variant="outline">{product.quantity}</Badge></td>
                          <td className="p-3 font-semibold text-green-600">EGP {product.revenue.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Open Tickets</p>
                    <p className="text-2xl font-bold">{stats.openTickets}</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Low Stock Items</p>
                    <p className="text-2xl font-bold">{stats.lowStockProducts}</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Avg Rating</p>
                    <p className="text-2xl font-bold">{stats.avgRating}⭐</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Pending Orders</p>
                    <p className="text-2xl font-bold">{stats.pendingOrders}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Report */}
          <TabsContent value="orders" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Orders Report</CardTitle>
                <CardDescription>{filteredOrders.length} orders in selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">Order ID</th>
                        <th className="text-left p-3 text-sm font-semibold">Date</th>
                        <th className="text-left p-3 text-sm font-semibold">Customer</th>
                        <th className="text-left p-3 text-sm font-semibold">Items</th>
                        <th className="text-left p-3 text-sm font-semibold">Status</th>
                        <th className="text-left p-3 text-sm font-semibold">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.slice(0, 20).map(order => (
                        <tr key={order.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 font-mono text-sm">{order.id}</td>
                          <td className="p-3 text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                          <td className="p-3 text-sm">{order.customer_name || "Customer"}</td>
                          <td className="p-3"><Badge variant="outline">{order.items?.length || 0}</Badge></td>
                          <td className="p-3"><Badge className={statusColors[order.status]}>{order.status}</Badge></td>
                          <td className="p-3 font-semibold">EGP {order.total?.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customers Report */}
          <TabsContent value="customers" className="space-y-6 mt-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {customerSegments.map(seg => (
                <Card key={seg.name}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={`w-4 h-4 rounded-full ${seg.color}`} />
                    <div>
                      <p className="text-sm text-slate-500">{seg.name}</p>
                      <p className="text-2xl font-bold">{seg.count}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Customer Report</CardTitle>
                <CardDescription>{customers.length} total customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">Customer</th>
                        <th className="text-left p-3 text-sm font-semibold">Email</th>
                        <th className="text-left p-3 text-sm font-semibold">Status</th>
                        <th className="text-left p-3 text-sm font-semibold">Orders</th>
                        <th className="text-left p-3 text-sm font-semibold">Total Spent</th>
                        <th className="text-left p-3 text-sm font-semibold">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map(c => (
                        <tr key={c.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 font-medium">{c.name}</td>
                          <td className="p-3 text-sm text-slate-600">{c.email}</td>
                          <td className="p-3"><Badge className={c.status === "active" ? "bg-green-100 text-green-700" : c.status === "banned" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}>{c.status}</Badge></td>
                          <td className="p-3">{c.orders_count}</td>
                          <td className="p-3 font-semibold text-green-600">EGP {c.total_spent?.toLocaleString()}</td>
                          <td className="p-3">{c.loyalty_points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Report */}
          <TabsContent value="products" className="space-y-6 mt-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-slate-500">Total Products</p>
                  <p className="text-3xl font-bold">{stats.totalProducts}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-slate-500">Low Stock</p>
                  <p className="text-3xl font-bold text-red-600">{stats.lowStockProducts}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-slate-500">Categories</p>
                  <p className="text-3xl font-bold">{categories.length}</p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Products Inventory Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">Product</th>
                        <th className="text-left p-3 text-sm font-semibold">Category</th>
                        <th className="text-left p-3 text-sm font-semibold">Price</th>
                        <th className="text-left p-3 text-sm font-semibold">Stock</th>
                        <th className="text-left p-3 text-sm font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 20).map(p => (
                        <tr key={p.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 font-medium">{p.name_en}</td>
                          <td className="p-3 text-sm">{categories.find(c => c.id === p.category_id)?.name_en || "N/A"}</td>
                          <td className="p-3">EGP {p.price?.toLocaleString()}</td>
                          <td className="p-3"><Badge variant={p.stock < 10 ? "destructive" : "outline"}>{p.stock}</Badge></td>
                          <td className="p-3"><Badge variant={p.is_active ? "default" : "secondary"}>{p.is_active ? "Active" : "Inactive"}</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Report */}
          <TabsContent value="audit" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Audit Logs Report</CardTitle>
                <CardDescription>{auditLogs.length} system events logged</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b">
                      <tr>
                        <th className="text-left p-3 text-sm font-semibold">Timestamp</th>
                        <th className="text-left p-3 text-sm font-semibold">User</th>
                        <th className="text-left p-3 text-sm font-semibold">Action</th>
                        <th className="text-left p-3 text-sm font-semibold">Details</th>
                        <th className="text-left p-3 text-sm font-semibold">IP Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs.slice(0, 30).map(log => (
                        <tr key={log.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-sm">{new Date(log.timestamp).toLocaleString()}</td>
                          <td className="p-3 font-medium">{log.user_name}</td>
                          <td className="p-3"><Badge variant="outline">{log.action?.replace(/_/g, " ")}</Badge></td>
                          <td className="p-3 text-sm text-slate-600 max-w-xs truncate">{log.details}</td>
                          <td className="p-3 text-sm font-mono">{log.ip_address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
