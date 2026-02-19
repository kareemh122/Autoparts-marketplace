import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Search, X, Filter, Download, User, Settings, Package, DollarSign, Shield, AlertTriangle, Clock, RefreshCw, FileText, Ban } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminAuditLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const { data: auditLogs = [], isLoading } = useQuery({
    queryKey: ["admin-audit-logs"],
    queryFn: () => base44.entities.AuditLog.list("-timestamp"),
  });

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.details?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.user_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === "all" || log.action?.includes(actionFilter);
    return matchesSearch && matchesAction;
  });

  const actionIcons = {
    user_login: <User className="w-4 h-4 text-blue-500" />,
    order_status_change: <Package className="w-4 h-4 text-purple-500" />,
    product_update: <Settings className="w-4 h-4 text-green-500" />,
    user_banned: <Ban className="w-4 h-4 text-red-500" />,
    promo_created: <DollarSign className="w-4 h-4 text-amber-500" />,
    refund_processed: <RefreshCw className="w-4 h-4 text-orange-500" />,
    reward_gifted: <DollarSign className="w-4 h-4 text-pink-500" />,
    inventory_alert: <AlertTriangle className="w-4 h-4 text-yellow-500" />,
    order_placed: <Package className="w-4 h-4 text-green-500" />,
  };

  const actionColors = {
    user_login: "bg-blue-100 text-blue-700",
    order_status_change: "bg-purple-100 text-purple-700",
    product_update: "bg-green-100 text-green-700",
    user_banned: "bg-red-100 text-red-700",
    promo_created: "bg-amber-100 text-amber-700",
    refund_processed: "bg-orange-100 text-orange-700",
    reward_gifted: "bg-pink-100 text-pink-700",
    inventory_alert: "bg-yellow-100 text-yellow-700",
    order_placed: "bg-emerald-100 text-emerald-700",
  };

  const formatAction = (action) => action.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Audit Logs</h1>
            <p className="text-slate-600">Track all system activities and changes</p>
          </div>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Export Logs</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Logs</p>
                  <p className="text-2xl font-bold">{auditLogs.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">User Logins</p>
                  <p className="text-2xl font-bold">{auditLogs.filter(l => l.action === "user_login").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Order Actions</p>
                  <p className="text-2xl font-bold">{auditLogs.filter(l => l.action?.includes("order")).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">System Alerts</p>
                  <p className="text-2xl font-bold">{auditLogs.filter(l => l.action === "inventory_alert").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:w-80">
            <Input placeholder="Search logs..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          </div>
          <Tabs value={actionFilter} onValueChange={setActionFilter} className="w-auto">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="login">Logins</TabsTrigger>
              <TabsTrigger value="order">Orders</TabsTrigger>
              <TabsTrigger value="product">Products</TabsTrigger>
              <TabsTrigger value="user">Users</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Logs List */}
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {isLoading ? (
                <div className="p-8 text-center text-slate-500">Loading logs...</div>
              ) : filteredLogs.length === 0 ? (
                <div className="p-8 text-center text-slate-500">No logs found</div>
              ) : (
                filteredLogs.map(log => (
                  <div key={log.id} className="p-4 hover:bg-slate-50 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      {actionIcons[log.action] || <FileText className="w-4 h-4 text-slate-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={actionColors[log.action] || "bg-slate-100 text-slate-700"}>
                          {formatAction(log.action)}
                        </Badge>
                        {log.entity_type && <Badge variant="outline">{log.entity_type}</Badge>}
                      </div>
                      <p className="text-sm text-slate-800 mb-1">{log.details}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {log.user_name}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(log.timestamp).toLocaleString()}</span>
                        {log.ip_address && <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {log.ip_address}</span>}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
