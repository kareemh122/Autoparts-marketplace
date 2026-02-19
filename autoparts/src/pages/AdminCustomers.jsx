import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, X, MoreVertical, Ban, UserCheck, Gift, Eye, Mail, Phone, Calendar, DollarSign, ShoppingCart, AlertTriangle, CheckCircle, XCircle, Loader2, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminCustomers() {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showBanDialog, setShowBanDialog] = useState(false);
  const [showGiftDialog, setShowGiftDialog] = useState(false);
  const [banReason, setBanReason] = useState("");
  const [giftPoints, setGiftPoints] = useState(100);
  const [giftReason, setGiftReason] = useState("");

  // Get customers from mock data
  const { data: customers = [], isLoading } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: () => base44.entities.Customer.list(),
  });

  // Get orders for stats
  const { data: orders = [] } = useQuery({
    queryKey: ["admin-orders-all"],
    queryFn: () => base44.entities.Order.list(),
  });

  // Filter customers
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === "active").length,
    inactive: customers.filter(c => c.status === "inactive").length,
    banned: customers.filter(c => c.status === "banned").length,
    totalRevenue: customers.reduce((sum, c) => sum + (c.total_spent || 0), 0),
  };

  const handleBanCustomer = () => {
    toast.success(`Customer ${selectedCustomer?.name} has been banned`, {
      description: `Reason: ${banReason}`
    });
    setShowBanDialog(false);
    setBanReason("");
    setSelectedCustomer(null);
  };

  const handleActivateCustomer = (customer) => {
    toast.success(`Customer ${customer.name} has been activated`);
  };

  const handleDeactivateCustomer = (customer) => {
    toast.success(`Customer ${customer.name} has been deactivated`);
  };

  const handleGiftPoints = () => {
    toast.success(`${giftPoints} points gifted to ${selectedCustomer?.name}`, {
      description: giftReason
    });
    setShowGiftDialog(false);
    setGiftPoints(100);
    setGiftReason("");
    setSelectedCustomer(null);
  };

  const statusColors = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-yellow-100 text-yellow-700",
    banned: "bg-red-100 text-red-700",
  };

  const statusIcons = {
    active: <CheckCircle className="w-3 h-3" />,
    inactive: <AlertTriangle className="w-3 h-3" />,
    banned: <XCircle className="w-3 h-3" />,
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Customer Management</h1>
          <p className="text-slate-600">Manage customers, view profiles, and handle account actions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Active</p>
                  <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Inactive</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.inactive}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Banned</p>
                  <p className="text-2xl font-bold text-red-600">{stats.banned}</p>
                </div>
                <Ban className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Revenue</p>
                  <p className="text-2xl font-bold text-green-600">EGP {(stats.totalRevenue / 1000).toFixed(0)}K</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Input placeholder="Search by name or email..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-4 h-4 text-slate-400" /></button>}
          </div>
          <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-auto">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="inactive">Inactive</TabsTrigger>
              <TabsTrigger value="banned">Banned</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Customers Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="text-left p-4 text-sm font-semibold">Customer</th>
                    <th className="text-left p-4 text-sm font-semibold">Contact</th>
                    <th className="text-left p-4 text-sm font-semibold">Orders</th>
                    <th className="text-left p-4 text-sm font-semibold">Spent</th>
                    <th className="text-left p-4 text-sm font-semibold">Points</th>
                    <th className="text-left p-4 text-sm font-semibold">Status</th>
                    <th className="text-left p-4 text-sm font-semibold">Joined</th>
                    <th className="text-right p-4 text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr><td colSpan={8} className="p-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto" /></td></tr>
                  ) : filteredCustomers.length === 0 ? (
                    <tr><td colSpan={8} className="p-8 text-center text-slate-500">No customers found</td></tr>
                  ) : (
                    filteredCustomers.map(customer => (
                      <tr key={customer.id} className="border-b hover:bg-slate-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                              {customer.name?.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium">{customer.name}</p>
                              <p className="text-xs text-slate-500">ID: {customer.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="text-sm">{customer.email}</p>
                          <p className="text-xs text-slate-500">{customer.phone}</p>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="font-mono">{customer.orders_count}</Badge>
                        </td>
                        <td className="p-4">
                          <span className="font-semibold text-green-600">EGP {customer.total_spent?.toLocaleString()}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-amber-500" />
                            <span className="font-medium">{customer.loyalty_points}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={`${statusColors[customer.status]} flex items-center gap-1 w-fit`}>
                            {statusIcons[customer.status]}
                            {customer.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm text-slate-600">
                          {new Date(customer.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setShowDetails(true); }}>
                                <Eye className="w-4 h-4 mr-2" /> View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setShowGiftDialog(true); }}>
                                <Gift className="w-4 h-4 mr-2" /> Gift Points
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {customer.status === "active" ? (
                                <>
                                  <DropdownMenuItem onClick={() => handleDeactivateCustomer(customer)}>
                                    <AlertTriangle className="w-4 h-4 mr-2 text-yellow-600" /> Deactivate
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setShowBanDialog(true); }} className="text-red-600">
                                    <Ban className="w-4 h-4 mr-2" /> Ban Customer
                                  </DropdownMenuItem>
                                </>
                              ) : customer.status === "inactive" ? (
                                <>
                                  <DropdownMenuItem onClick={() => handleActivateCustomer(customer)} className="text-green-600">
                                    <CheckCircle className="w-4 h-4 mr-2" /> Activate
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setShowBanDialog(true); }} className="text-red-600">
                                    <Ban className="w-4 h-4 mr-2" /> Ban Customer
                                  </DropdownMenuItem>
                                </>
                              ) : (
                                <DropdownMenuItem onClick={() => handleActivateCustomer(customer)} className="text-green-600">
                                  <CheckCircle className="w-4 h-4 mr-2" /> Unban & Activate
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Customer Details Dialog */}
        <Dialog open={showDetails} onOpenChange={setShowDetails}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Customer Details</DialogTitle>
            </DialogHeader>
            {selectedCustomer && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                    {selectedCustomer.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedCustomer.name}</h3>
                    <Badge className={statusColors[selectedCustomer.status]}>{selectedCustomer.status}</Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><Mail className="w-4 h-4" /> Email</div>
                    <p className="font-medium">{selectedCustomer.email}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><Phone className="w-4 h-4" /> Phone</div>
                    <p className="font-medium">{selectedCustomer.phone}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><ShoppingCart className="w-4 h-4" /> Orders</div>
                    <p className="font-medium">{selectedCustomer.orders_count} orders</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><DollarSign className="w-4 h-4" /> Total Spent</div>
                    <p className="font-medium text-green-600">EGP {selectedCustomer.total_spent?.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><Star className="w-4 h-4" /> Loyalty Points</div>
                    <p className="font-medium text-amber-600">{selectedCustomer.loyalty_points} points</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-500 mb-1"><Calendar className="w-4 h-4" /> Last Order</div>
                    <p className="font-medium">{selectedCustomer.last_order ? new Date(selectedCustomer.last_order).toLocaleDateString() : "Never"}</p>
                  </div>
                </div>

                {selectedCustomer.ban_reason && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm font-medium text-red-700">Ban Reason:</p>
                    <p className="text-red-600">{selectedCustomer.ban_reason}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Ban Customer Dialog */}
        <Dialog open={showBanDialog} onOpenChange={setShowBanDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600"><Ban className="w-5 h-5" /> Ban Customer</DialogTitle>
              <DialogDescription>This will prevent the customer from placing orders or accessing their account.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Customer</Label>
                <p className="font-medium">{selectedCustomer?.name} ({selectedCustomer?.email})</p>
              </div>
              <div>
                <Label>Ban Reason *</Label>
                <textarea className="w-full p-2 border rounded-md h-24" placeholder="Provide a reason for banning this customer..." value={banReason} onChange={e => setBanReason(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowBanDialog(false)}>Cancel</Button>
              <Button variant="destructive" onClick={handleBanCustomer} disabled={!banReason.trim()}>
                <Ban className="w-4 h-4 mr-2" /> Ban Customer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Gift Points Dialog */}
        <Dialog open={showGiftDialog} onOpenChange={setShowGiftDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Gift className="w-5 h-5 text-amber-500" /> Gift Loyalty Points</DialogTitle>
              <DialogDescription>Award bonus points to {selectedCustomer?.name}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Current Points</Label>
                <p className="font-medium text-amber-600">{selectedCustomer?.loyalty_points} points</p>
              </div>
              <div>
                <Label>Points to Gift</Label>
                <Input type="number" min="1" value={giftPoints} onChange={e => setGiftPoints(parseInt(e.target.value) || 0)} />
              </div>
              <div>
                <Label>Reason (optional)</Label>
                <Input placeholder="e.g., Customer appreciation, issue compensation..." value={giftReason} onChange={e => setGiftReason(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowGiftDialog(false)}>Cancel</Button>
              <Button onClick={handleGiftPoints} className="bg-amber-500 hover:bg-amber-600">
                <Gift className="w-4 h-4 mr-2" /> Gift {giftPoints} Points
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
