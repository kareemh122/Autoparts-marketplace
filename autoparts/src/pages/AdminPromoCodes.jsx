import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Tag, Gift, Truck, Percent, DollarSign, Copy, Users, ShoppingBag, Clock, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

const PROMO_TYPES = [
  { value: "percentage", label: "Percentage Off", icon: Percent, description: "Discount by percentage (e.g., 20% off)" },
  { value: "fixed_amount", label: "Fixed Amount", icon: DollarSign, description: "Fixed discount value (e.g., EGP 50 off)" },
  { value: "free_delivery", label: "Free Delivery", icon: Truck, description: "Waive shipping costs entirely" },
  { value: "bogo", label: "Buy One Get One", icon: ShoppingBag, description: "Buy X, get Y free or discounted" },
  { value: "gift", label: "Gift Code", icon: Gift, description: "Gift credit to another customer" },
];

const TARGET_OPTIONS = [
  { value: "all", label: "All Customers" },
  { value: "new_user", label: "New Users Only" },
  { value: "returning", label: "Returning Customers" },
  { value: "high_spender", label: "High Spenders (>EGP 5000)" },
  { value: "inactive", label: "Inactive Users (30+ days)" },
  { value: "vip", label: "VIP Members" },
];

const PURPOSE_OPTIONS = [
  { id: "welcome", label: "Welcome offer for new users" },
  { id: "win_back", label: "Win back inactive customers" },
  { id: "loyalty_reward", label: "Loyalty reward" },
  { id: "seasonal", label: "Seasonal promotion" },
  { id: "flash_sale", label: "Flash sale" },
  { id: "referral", label: "Referral bonus" },
  { id: "apology", label: "Customer apology/compensation" },
  { id: "bulk_order", label: "Bulk order discount" },
];

export default function AdminPromoCodes() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [formData, setFormData] = useState({
    code: "",
    type: "percentage",
    value: 0,
    min_order_amount: null,
    max_discount: null,
    usage_limit: null,
    usage_per_user: 1,
    is_active: true,
    starts_at: "",
    expires_at: "",
    target_audience: "all",
    purposes: [],
    bogo_buy_qty: 1,
    bogo_get_qty: 1,
    bogo_get_discount: 100,
    applies_to: "all", // all, categories, products
    category_ids: [],
    product_ids: [],
    gift_recipient_email: "",
    stackable: false,
    first_order_only: false,
    description: "",
  });

  const { data: promoCodes = [] } = useQuery({
    queryKey: ["admin-promo-codes"],
    queryFn: () => base44.entities.PromoCode.list("-created_date", 100),
  });

  const createPromoMutation = useMutation({
    mutationFn: (data) => base44.entities.PromoCode.create({ ...data, used_count: 0, created_date: new Date().toISOString() }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-promo-codes"] }); setIsDialogOpen(false); resetForm(); toast.success("Promo code created!"); },
  });

  const updatePromoMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PromoCode.update(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-promo-codes"] }); setIsDialogOpen(false); resetForm(); toast.success("Updated!"); },
  });

  const deletePromoMutation = useMutation({
    mutationFn: (id) => base44.entities.PromoCode.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["admin-promo-codes"] }); toast.success("Deleted"); },
  });

  const resetForm = () => {
    setFormData({
      code: "", type: "percentage", value: 0, min_order_amount: null, max_discount: null,
      usage_limit: null, usage_per_user: 1, is_active: true, starts_at: "", expires_at: "",
      target_audience: "all", purposes: [], bogo_buy_qty: 1, bogo_get_qty: 1, bogo_get_discount: 100,
      applies_to: "all", category_ids: [], product_ids: [], gift_recipient_email: "", stackable: false,
      first_order_only: false, description: "",
    });
    setEditingPromo(null);
  };

  const handleEdit = (promo) => { setEditingPromo(promo); setFormData({ ...formData, ...promo }); setIsDialogOpen(true); };
  const handleSubmit = () => { editingPromo ? updatePromoMutation.mutate({ id: editingPromo.id, data: formData }) : createPromoMutation.mutate(formData); };
  const generateCode = () => { setFormData({ ...formData, code: `PROMO${Math.random().toString(36).substring(2, 8).toUpperCase()}` }); };
  const copyCode = (code) => { navigator.clipboard.writeText(code); toast.success("Code copied!"); };
  const togglePurpose = (purposeId) => {
    const newPurposes = formData.purposes.includes(purposeId)
      ? formData.purposes.filter(p => p !== purposeId)
      : [...formData.purposes, purposeId];
    setFormData({ ...formData, purposes: newPurposes });
  };

  // Filter promos
  const filteredPromos = promoCodes.filter(p => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return p.is_active;
    if (activeTab === "expired") return p.expires_at && new Date(p.expires_at) < new Date();
    return p.type === activeTab;
  });

  // Stats
  const stats = {
    total: promoCodes.length,
    active: promoCodes.filter(p => p.is_active).length,
    used: promoCodes.reduce((sum, p) => sum + (p.used_count || 0), 0),
    expired: promoCodes.filter(p => p.expires_at && new Date(p.expires_at) < new Date()).length,
  };

  const typeIcons = { percentage: Percent, fixed_amount: DollarSign, free_delivery: Truck, bogo: ShoppingBag, gift: Gift };
  const typeColors = { percentage: "bg-blue-100 text-blue-700", fixed_amount: "bg-green-100 text-green-700", free_delivery: "bg-purple-100 text-purple-700", bogo: "bg-orange-100 text-orange-700", gift: "bg-pink-100 text-pink-700" };

  const formatValue = (promo) => {
    switch (promo.type) {
      case "percentage": return `${promo.value}% off`;
      case "fixed_amount": return `EGP ${promo.value} off`;
      case "free_delivery": return "Free Shipping";
      case "bogo": return `Buy ${promo.bogo_buy_qty || 1}, Get ${promo.bogo_get_qty || 1} at ${promo.bogo_get_discount || 100}% off`;
      case "gift": return `EGP ${promo.value} Gift`;
      default: return promo.value;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Promo Codes</h1>
            <p className="text-slate-600">Comprehensive discount and offer management</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => { resetForm(); setIsDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" /> Create Promo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><Tag className="w-6 h-6 text-blue-600" /></div>
              <div><p className="text-sm text-slate-500">Total Codes</p><p className="text-2xl font-bold">{stats.total}</p></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle className="w-6 h-6 text-green-600" /></div>
              <div><p className="text-sm text-slate-500">Active</p><p className="text-2xl font-bold text-green-600">{stats.active}</p></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center"><Users className="w-6 h-6 text-purple-600" /></div>
              <div><p className="text-sm text-slate-500">Total Uses</p><p className="text-2xl font-bold">{stats.used}</p></div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center"><Clock className="w-6 h-6 text-red-600" /></div>
              <div><p className="text-sm text-slate-500">Expired</p><p className="text-2xl font-bold text-red-600">{stats.expired}</p></div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All ({promoCodes.length})</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="percentage">Percentage</TabsTrigger>
            <TabsTrigger value="bogo">BOGO</TabsTrigger>
            <TabsTrigger value="free_delivery">Free Delivery</TabsTrigger>
            <TabsTrigger value="gift">Gift</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Promo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPromos.map(promo => {
            const TypeIcon = typeIcons[promo.type] || Tag;
            const isExpired = promo.expires_at && new Date(promo.expires_at) < new Date();
            return (
              <Card key={promo.id} className={`relative overflow-hidden ${isExpired ? "opacity-60" : ""}`}>
                <div className={`absolute top-0 left-0 w-1 h-full ${promo.is_active && !isExpired ? "bg-green-500" : "bg-slate-300"}`} />
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeColors[promo.type] || "bg-slate-100"}`}>
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-lg">{promo.code}</span>
                          <button onClick={() => copyCode(promo.code)} className="text-slate-400 hover:text-slate-600">
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <Badge className={typeColors[promo.type]}>{promo.type.replace("_", " ")}</Badge>
                      </div>
                    </div>
                    <Badge variant={promo.is_active && !isExpired ? "default" : "secondary"}>
                      {isExpired ? "Expired" : promo.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </div>

                  <p className="font-semibold text-lg mb-2">{formatValue(promo)}</p>
                  
                  {promo.description && <p className="text-sm text-slate-600 mb-2">{promo.description}</p>}

                  <div className="flex flex-wrap gap-1 mb-3">
                    {promo.min_order_amount && <Badge variant="outline">Min: EGP {promo.min_order_amount}</Badge>}
                    {promo.max_discount && <Badge variant="outline">Max: EGP {promo.max_discount}</Badge>}
                    {promo.first_order_only && <Badge variant="outline">First Order</Badge>}
                    {promo.target_audience !== "all" && <Badge variant="outline">{TARGET_OPTIONS.find(t => t.value === promo.target_audience)?.label}</Badge>}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="text-sm text-slate-500">
                      Used: {promo.used_count || 0}{promo.usage_limit ? ` / ${promo.usage_limit}` : ""}
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(promo)}><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-red-500" onClick={() => { if (confirm("Delete this promo code?")) deletePromoMutation.mutate(promo.id); }}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  </div>

                  {promo.expires_at && (
                    <div className="text-xs text-slate-400 mt-2">
                      {isExpired ? "Expired" : "Expires"}: {new Date(promo.expires_at).toLocaleDateString()}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Create/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPromo ? "Edit" : "Create"} Promo Code</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6 mt-4">
              {/* Code */}
              <div className="flex gap-2">
                <div className="flex-1">
                  <Label>Promo Code *</Label>
                  <Input value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })} placeholder="SAVE20" />
                </div>
                <Button variant="outline" className="mt-6" onClick={generateCode}>Generate</Button>
              </div>

              {/* Type Selection */}
              <div>
                <Label>Discount Type *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {PROMO_TYPES.map(type => {
                    const TypeIcon = type.icon;
                    return (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, type: type.value })}
                        className={`p-3 rounded-lg border-2 text-left transition-all ${formData.type === type.value ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300"}`}
                      >
                        <TypeIcon className="w-5 h-5 mb-1" />
                        <p className="font-medium text-sm">{type.label}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Type-specific fields */}
              {formData.type === "percentage" && (
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Percentage Off *</Label><Input type="number" value={formData.value} onChange={e => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })} placeholder="20" /></div>
                  <div><Label>Max Discount (EGP)</Label><Input type="number" value={formData.max_discount || ""} onChange={e => setFormData({ ...formData, max_discount: e.target.value ? parseFloat(e.target.value) : null })} placeholder="500" /></div>
                </div>
              )}

              {formData.type === "fixed_amount" && (
                <div><Label>Discount Amount (EGP) *</Label><Input type="number" value={formData.value} onChange={e => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })} placeholder="100" /></div>
              )}

              {formData.type === "bogo" && (
                <div className="p-4 bg-orange-50 rounded-lg space-y-3">
                  <p className="font-medium text-orange-700">Buy One Get One Settings</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div><Label>Buy Qty</Label><Input type="number" min="1" value={formData.bogo_buy_qty} onChange={e => setFormData({ ...formData, bogo_buy_qty: parseInt(e.target.value) || 1 })} /></div>
                    <div><Label>Get Qty</Label><Input type="number" min="1" value={formData.bogo_get_qty} onChange={e => setFormData({ ...formData, bogo_get_qty: parseInt(e.target.value) || 1 })} /></div>
                    <div><Label>Get % Off</Label><Input type="number" min="0" max="100" value={formData.bogo_get_discount} onChange={e => setFormData({ ...formData, bogo_get_discount: parseInt(e.target.value) || 100 })} /></div>
                  </div>
                  <p className="text-xs text-orange-600">Example: Buy 2, Get 1 at 50% off</p>
                </div>
              )}

              {formData.type === "gift" && (
                <div className="p-4 bg-pink-50 rounded-lg space-y-3">
                  <p className="font-medium text-pink-700">Gift Code Settings</p>
                  <div><Label>Gift Value (EGP) *</Label><Input type="number" value={formData.value} onChange={e => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })} placeholder="200" /></div>
                  <div><Label>Recipient Email (optional)</Label><Input type="email" value={formData.gift_recipient_email} onChange={e => setFormData({ ...formData, gift_recipient_email: e.target.value })} placeholder="friend@email.com" /></div>
                </div>
              )}

              <Separator />

              {/* Restrictions */}
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Min Order Amount (EGP)</Label><Input type="number" value={formData.min_order_amount || ""} onChange={e => setFormData({ ...formData, min_order_amount: e.target.value ? parseFloat(e.target.value) : null })} placeholder="0" /></div>
                <div><Label>Usage Limit</Label><Input type="number" value={formData.usage_limit || ""} onChange={e => setFormData({ ...formData, usage_limit: e.target.value ? parseInt(e.target.value) : null })} placeholder="Unlimited" /></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div><Label>Uses Per Customer</Label><Input type="number" min="1" value={formData.usage_per_user} onChange={e => setFormData({ ...formData, usage_per_user: parseInt(e.target.value) || 1 })} /></div>
                <div>
                  <Label>Target Audience</Label>
                  <Select value={formData.target_audience} onValueChange={v => setFormData({ ...formData, target_audience: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {TARGET_OPTIONS.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Start Date</Label><Input type="date" value={formData.starts_at?.split("T")[0] || ""} onChange={e => setFormData({ ...formData, starts_at: e.target.value })} /></div>
                <div><Label>Expiry Date</Label><Input type="date" value={formData.expires_at?.split("T")[0] || ""} onChange={e => setFormData({ ...formData, expires_at: e.target.value })} /></div>
              </div>

              {/* Purpose checkboxes */}
              <div>
                <Label>Purpose (for internal tracking)</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {PURPOSE_OPTIONS.map(purpose => (
                    <label key={purpose.id} className="flex items-center gap-2 p-2 rounded border cursor-pointer hover:bg-slate-50">
                      <Checkbox checked={formData.purposes.includes(purpose.id)} onCheckedChange={() => togglePurpose(purpose.id)} />
                      <span className="text-sm">{purpose.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <span>First Order Only</span>
                  <Switch checked={formData.first_order_only} onCheckedChange={v => setFormData({ ...formData, first_order_only: v })} />
                </label>
                <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <span>Stackable with other offers</span>
                  <Switch checked={formData.stackable} onCheckedChange={v => setFormData({ ...formData, stackable: v })} />
                </label>
                <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <span>Active</span>
                  <Switch checked={formData.is_active} onCheckedChange={v => setFormData({ ...formData, is_active: v })} />
                </label>
              </div>

              {/* Description */}
              <div>
                <Label>Description (internal note)</Label>
                <textarea className="w-full border rounded-lg p-2 h-20 mt-1" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Winter sale promo for returning customers..." />
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit} disabled={!formData.code.trim()}>
                {editingPromo ? "Update" : "Create"} Promo Code
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
