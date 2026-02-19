import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Eye, Search, Filter, Plus, Edit, Trash2, Truck, Package, 
  Clock, CheckCircle, XCircle, Download, RefreshCw, ChevronDown,
  DollarSign, ShoppingCart, Users, TrendingUp, Calendar, MapPin, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

const statusConfig = {
  pending: { color: "bg-amber-100 text-amber-800 border-amber-200", icon: Clock, label: "Pending" },
  processing: { color: "bg-blue-100 text-blue-800 border-blue-200", icon: Package, label: "Processing" },
  shipped: { color: "bg-purple-100 text-purple-800 border-purple-200", icon: Truck, label: "Shipped" },
  delivered: { color: "bg-green-100 text-green-800 border-green-200", icon: CheckCircle, label: "Delivered" },
  cancelled: { color: "bg-red-100 text-red-800 border-red-200", icon: XCircle, label: "Cancelled" },
};

const paymentStatusConfig = {
  pending: { color: "bg-amber-50 text-amber-700", label: "Pending" },
  paid: { color: "bg-green-50 text-green-700", label: "Paid" },
  refunded: { color: "bg-red-50 text-red-700", label: "Refunded" },
};

export default function AdminOrders() {
  const queryClient = useQueryClient();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [deleteOrder, setDeleteOrder] = useState(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  
  // Filters
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPayment, setFilterPayment] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");

  // New order form
  const [newOrder, setNewOrder] = useState({
    customer_name: "",
    customer_phone: "",
    customer_email: "",
    shipping_address: "",
    shipping_city: "Cairo",
    items: [],
    notes: "",
    payment_method: "cash",
  });

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => base44.entities.Order.list("-created_date", 500),
  });

  // Calculate stats
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing").length,
    shipped: orders.filter(o => o.status === "shipped").length,
    delivered: orders.filter(o => o.status === "delivered").length,
    cancelled: orders.filter(o => o.status === "cancelled").length,
    revenue: orders.filter(o => o.payment_status === "paid").reduce((sum, o) => sum + (o.total || 0), 0),
    avgOrder: orders.length > 0 ? orders.reduce((sum, o) => sum + (o.total || 0), 0) / orders.length : 0,
  };

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    const matchesPayment = filterPayment === "all" || order.payment_status === filterPayment;
    const matchesSearch = !searchQuery || 
      order.order_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.shipping_address?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.shipping_address?.phone?.includes(searchQuery);
    
    // Date filter
    let matchesDate = true;
    if (dateRange !== "all") {
      const orderDate = new Date(order.created_date);
      const now = new Date();
      const daysDiff = (now - orderDate) / (1000 * 60 * 60 * 24);
      matchesDate = dateRange === "today" ? daysDiff < 1 :
                    dateRange === "week" ? daysDiff < 7 :
                    dateRange === "month" ? daysDiff < 30 : true;
    }
    
    return matchesStatus && matchesPayment && matchesSearch && matchesDate;
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Order.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order updated!");
      setEditingOrder(null);
    },
  });

  const deleteOrderMutation = useMutation({
    mutationFn: (id) => base44.entities.Order.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order deleted");
      setDeleteOrder(null);
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: (data) => base44.entities.Order.create({
      ...data,
      order_number: `ORD-${Date.now()}`,
      status: "pending",
      payment_status: "pending",
      created_date: new Date().toISOString(),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order created!");
      setIsCreateDialogOpen(false);
      setNewOrder({
        customer_name: "",
        customer_phone: "",
        customer_email: "",
        shipping_address: "",
        shipping_city: "Cairo",
        items: [],
        notes: "",
        payment_method: "cash",
      });
    },
  });

  const handleStatusChange = (order, newStatus) => {
    updateOrderMutation.mutate({
      id: order.id,
      data: { 
        status: newStatus,
        ...(newStatus === "shipped" && { shipped_date: new Date().toISOString() }),
        ...(newStatus === "delivered" && { delivered_date: new Date().toISOString() }),
      }
    });
  };

  const handlePaymentStatusChange = (order, newStatus) => {
    updateOrderMutation.mutate({
      id: order.id,
      data: { payment_status: newStatus }
    });
  };

  const exportCSV = () => {
    const csv = [
      ["Order #", "Date", "Customer", "Phone", "City", "Total", "Status", "Payment"].join(","),
      ...filteredOrders.map(o => [
        o.order_number,
        new Date(o.created_date).toLocaleDateString(),
        o.shipping_address?.name || "",
        o.shipping_address?.phone || "",
        o.shipping_address?.city || "",
        o.total,
        o.status,
        o.payment_status
      ].join(","))
    ].join("\n");
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    toast.success("Orders exported!");
  };

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Orders Management</h1>
            <p className="text-slate-600">{orders.length} total orders</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => queryClient.invalidateQueries({ queryKey: ["admin-orders"] })}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" onClick={exportCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Order
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-xs text-slate-500">Total Orders</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                  <p className="text-xs text-slate-500">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Truck className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.shipped}</p>
                  <p className="text-xs text-slate-500">Shipped</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.delivered}</p>
                  <p className="text-xs text-slate-500">Delivered</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">EGP {(stats.revenue / 1000).toFixed(1)}k</p>
                  <p className="text-xs text-slate-500">Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">EGP {stats.avgOrder.toFixed(0)}</p>
                  <p className="text-xs text-slate-500">Avg Order</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search by order #, customer name, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPayment} onValueChange={setFilterPayment}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[150px]">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-left p-4 text-sm font-semibold">Order #</th>
                  <th className="text-left p-4 text-sm font-semibold">Date</th>
                  <th className="text-left p-4 text-sm font-semibold">Customer</th>
                  <th className="text-left p-4 text-sm font-semibold">Items</th>
                  <th className="text-left p-4 text-sm font-semibold">Total</th>
                  <th className="text-left p-4 text-sm font-semibold">Status</th>
                  <th className="text-left p-4 text-sm font-semibold">Payment</th>
                  <th className="text-right p-4 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">
                      No orders found matching your criteria
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const statusInfo = statusConfig[order.status] || statusConfig.pending;
                    const paymentInfo = paymentStatusConfig[order.payment_status] || paymentStatusConfig.pending;
                    
                    return (
                      <tr key={order.id} className="border-b hover:bg-slate-50">
                        <td className="p-4">
                          <span className="font-mono text-sm font-medium text-blue-600">
                            {order.order_number}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="text-sm">
                            {new Date(order.created_date).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-slate-500">
                            {new Date(order.created_date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-medium text-sm">{order.shipping_address?.name || "N/A"}</div>
                          <div className="text-xs text-slate-500">{order.shipping_address?.phone}</div>
                        </td>
                        <td className="p-4 text-sm">
                          {order.items?.length || 0} items
                        </td>
                        <td className="p-4 font-semibold">
                          EGP {order.total?.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className={`${statusInfo.color} border`}>
                                <statusInfo.icon className="w-3 h-3 mr-1" />
                                {statusInfo.label}
                                <ChevronDown className="w-3 h-3 ml-1" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              {Object.entries(statusConfig).map(([key, config]) => (
                                <DropdownMenuItem 
                                  key={key}
                                  onClick={() => handleStatusChange(order, key)}
                                  className={order.status === key ? "bg-slate-100" : ""}
                                >
                                  <config.icon className="w-4 h-4 mr-2" />
                                  {config.label}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className={paymentInfo.color}>
                                {paymentInfo.label}
                                <ChevronDown className="w-3 h-3 ml-1" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              {Object.entries(paymentStatusConfig).map(([key, config]) => (
                                <DropdownMenuItem 
                                  key={key}
                                  onClick={() => handlePaymentStatusChange(order, key)}
                                  className={order.payment_status === key ? "bg-slate-100" : ""}
                                >
                                  {config.label}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedOrder(order)}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setEditingOrder(order)}
                              title="Edit Order"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500 hover:text-red-600"
                              onClick={() => setDeleteOrder(order)}
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* View Order Dialog */}
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Order Details - {selectedOrder?.order_number}</DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-6 mt-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Status</p>
                    <Badge className={statusConfig[selectedOrder.status]?.color}>
                      {statusConfig[selectedOrder.status]?.label}
                    </Badge>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Payment</p>
                    <Badge className={paymentStatusConfig[selectedOrder.payment_status]?.color}>
                      {paymentStatusConfig[selectedOrder.payment_status]?.label}
                    </Badge>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Date</p>
                    <p className="font-medium text-sm">{new Date(selectedOrder.created_date).toLocaleDateString()}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Method</p>
                    <p className="font-medium text-sm capitalize">{selectedOrder.payment_method}</p>
                  </div>
                </div>

                <Separator />
                
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Shipping Address
                  </h3>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-medium">{selectedOrder.shipping_address?.name}</p>
                    <p className="text-sm text-slate-600 flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {selectedOrder.shipping_address?.phone}
                    </p>
                    <p className="text-sm text-slate-600">{selectedOrder.shipping_address?.address}</p>
                    <p className="text-sm text-slate-600">
                      {selectedOrder.shipping_address?.city}, {selectedOrder.shipping_address?.postal_code}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Order Items</h3>
                  <div className="space-y-2">
                    {selectedOrder.items?.map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          {item.product_image && (
                            <img src={item.product_image} alt="" className="w-12 h-12 rounded object-cover" />
                          )}
                          <div>
                            <p className="font-medium">{item.product_name}</p>
                            <p className="text-sm text-slate-500">Qty: {item.quantity} × EGP {item.unit_price}</p>
                          </div>
                        </div>
                        <p className="font-semibold">EGP {item.total_price?.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span>EGP {selectedOrder.subtotal?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span>{selectedOrder.shipping_amount === 0 ? "Free" : `EGP ${selectedOrder.shipping_amount}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span>EGP {selectedOrder.total?.toLocaleString()}</span>
                  </div>
                  {selectedOrder.deposit_amount && (
                    <div className="flex justify-between text-blue-600">
                      <span>Deposit (25%)</span>
                      <span>EGP {selectedOrder.deposit_amount?.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Order Dialog */}
        <Dialog open={!!editingOrder} onOpenChange={() => setEditingOrder(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Order - {editingOrder?.order_number}</DialogTitle>
            </DialogHeader>
            {editingOrder && (
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Order Status</Label>
                    <Select
                      value={editingOrder.status}
                      onValueChange={(value) => setEditingOrder({ ...editingOrder, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(statusConfig).map(([key, config]) => (
                          <SelectItem key={key} value={key}>{config.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Payment Status</Label>
                    <Select
                      value={editingOrder.payment_status}
                      onValueChange={(value) => setEditingOrder({ ...editingOrder, payment_status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(paymentStatusConfig).map(([key, config]) => (
                          <SelectItem key={key} value={key}>{config.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Tracking Number</Label>
                  <Input
                    value={editingOrder.tracking_number || ""}
                    onChange={(e) => setEditingOrder({ ...editingOrder, tracking_number: e.target.value })}
                    placeholder="Enter tracking number"
                  />
                </div>
                <div>
                  <Label>Admin Notes</Label>
                  <Textarea
                    value={editingOrder.admin_notes || ""}
                    onChange={(e) => setEditingOrder({ ...editingOrder, admin_notes: e.target.value })}
                    placeholder="Internal notes..."
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setEditingOrder(null)}>Cancel</Button>
                  <Button onClick={() => updateOrderMutation.mutate({ id: editingOrder.id, data: editingOrder })}>
                    Save Changes
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation */}
        <AlertDialog open={!!deleteOrder} onOpenChange={() => setDeleteOrder(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Order?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete order {deleteOrder?.order_number}? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 hover:bg-red-700"
                onClick={() => deleteOrderMutation.mutate(deleteOrder.id)}
              >
                Delete Order
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Create Order Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Customer Name</Label>
                  <Input
                    value={newOrder.customer_name}
                    onChange={(e) => setNewOrder({ ...newOrder, customer_name: e.target.value })}
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input
                    value={newOrder.customer_phone}
                    onChange={(e) => setNewOrder({ ...newOrder, customer_phone: e.target.value })}
                    placeholder="+20 100 XXX XXXX"
                  />
                </div>
              </div>
              <div>
                <Label>Shipping Address</Label>
                <Input
                  value={newOrder.shipping_address}
                  onChange={(e) => setNewOrder({ ...newOrder, shipping_address: e.target.value })}
                  placeholder="Full address"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>City</Label>
                  <Select
                    value={newOrder.shipping_city}
                    onValueChange={(value) => setNewOrder({ ...newOrder, shipping_city: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cairo">Cairo</SelectItem>
                      <SelectItem value="Giza">Giza</SelectItem>
                      <SelectItem value="Alexandria">Alexandria</SelectItem>
                      <SelectItem value="Mansoura">Mansoura</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Payment Method</Label>
                  <Select
                    value={newOrder.payment_method}
                    onValueChange={(value) => setNewOrder({ ...newOrder, payment_method: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash on Delivery</SelectItem>
                      <SelectItem value="visa">Credit Card</SelectItem>
                      <SelectItem value="instapay">InstaPay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Notes</Label>
                <Textarea
                  value={newOrder.notes}
                  onChange={(e) => setNewOrder({ ...newOrder, notes: e.target.value })}
                  placeholder="Order notes..."
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => createOrderMutation.mutate({
                  shipping_address: {
                    name: newOrder.customer_name,
                    phone: newOrder.customer_phone,
                    address: newOrder.shipping_address,
                    city: newOrder.shipping_city,
                  },
                  payment_method: newOrder.payment_method,
                  notes: newOrder.notes,
                  items: [],
                  subtotal: 0,
                  shipping_amount: 0,
                  total: 0,
                })}>
                  Create Order
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
