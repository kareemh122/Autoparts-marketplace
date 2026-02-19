import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, X, MessageSquare, AlertCircle, CheckCircle, Clock, User, Package, CreditCard, HelpCircle, Loader2, Send, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminTickets() {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [response, setResponse] = useState("");

  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ["admin-tickets"],
    queryFn: () => base44.entities.Ticket.list("-created_at"),
  });

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.user_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.id?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === "open").length,
    inProgress: tickets.filter(t => t.status === "in_progress").length,
    resolved: tickets.filter(t => t.status === "resolved").length,
  };

  const handleResolve = () => {
    toast.success(`Ticket ${selectedTicket?.id} resolved`);
    setShowDetails(false);
    setResponse("");
    setSelectedTicket(null);
  };

  const handleAssign = () => {
    toast.success(`Ticket ${selectedTicket?.id} assigned to you`);
  };

  const statusColors = {
    open: "bg-yellow-100 text-yellow-700",
    in_progress: "bg-blue-100 text-blue-700",
    resolved: "bg-green-100 text-green-700",
  };

  const statusIcons = {
    open: <AlertCircle className="w-3 h-3" />,
    in_progress: <Clock className="w-3 h-3" />,
    resolved: <CheckCircle className="w-3 h-3" />,
  };

  const priorityColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-green-100 text-green-700 border-green-200",
  };

  const categoryIcons = {
    order_issue: <Package className="w-4 h-4" />,
    payment: <CreditCard className="w-4 h-4" />,
    shipping: <Package className="w-4 h-4" />,
    product_inquiry: <HelpCircle className="w-4 h-4" />,
    general: <MessageSquare className="w-4 h-4" />,
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Support Tickets</h1>
          <p className="text-slate-600">Manage customer complaints and inquiries</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="cursor-pointer hover:shadow-md" onClick={() => setStatusFilter("all")}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md border-l-4 border-l-yellow-500" onClick={() => setStatusFilter("open")}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Open</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.open}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md border-l-4 border-l-blue-500" onClick={() => setStatusFilter("in_progress")}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md border-l-4 border-l-green-500" onClick={() => setStatusFilter("resolved")}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Resolved</p>
                  <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Input placeholder="Search tickets..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          </div>
          <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-auto">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tickets List */}
        <div className="space-y-4">
          {isLoading ? (
            <Card><CardContent className="p-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto" /></CardContent></Card>
          ) : filteredTickets.length === 0 ? (
            <Card><CardContent className="p-8 text-center text-slate-500">No tickets found</CardContent></Card>
          ) : (
            filteredTickets.map(ticket => (
              <Card key={ticket.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setSelectedTicket(ticket); setShowDetails(true); }}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm text-slate-500">{ticket.id}</span>
                        <Badge className={statusColors[ticket.status] + " flex items-center gap-1"}>
                          {statusIcons[ticket.status]} {ticket.status.replace("_", " ")}
                        </Badge>
                        <Badge variant="outline" className={priorityColors[ticket.priority]}>
                          {ticket.priority}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          {categoryIcons[ticket.category]} {ticket.category.replace("_", " ")}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-1">{ticket.subject}</h3>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-2">{ticket.description}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {ticket.user_name}</span>
                        <span>{new Date(ticket.created_at).toLocaleString()}</span>
                        {ticket.order_id && <span className="flex items-center gap-1"><Package className="w-3 h-3" /> {ticket.order_id}</span>}
                      </div>
                    </div>
                    <Button variant="outline" size="sm"><Eye className="w-4 h-4 mr-1" /> View</Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Ticket Details Dialog */}
        <Dialog open={showDetails} onOpenChange={setShowDetails}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Ticket Details</DialogTitle>
              <DialogDescription>{selectedTicket?.id}</DialogDescription>
            </DialogHeader>
            {selectedTicket && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={statusColors[selectedTicket.status] + " flex items-center gap-1"}>
                    {statusIcons[selectedTicket.status]} {selectedTicket.status.replace("_", " ")}
                  </Badge>
                  <Badge variant="outline" className={priorityColors[selectedTicket.priority]}>{selectedTicket.priority} priority</Badge>
                  <Badge variant="outline">{selectedTicket.category.replace("_", " ")}</Badge>
                </div>

                <div>
                  <h3 className="font-bold text-xl mb-2">{selectedTicket.subject}</h3>
                  <p className="text-slate-600">{selectedTicket.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Customer</p>
                    <p className="font-medium">{selectedTicket.user_name}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500">Created</p>
                    <p className="font-medium">{new Date(selectedTicket.created_at).toLocaleString()}</p>
                  </div>
                  {selectedTicket.order_id && (
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">Related Order</p>
                      <p className="font-medium text-blue-600">{selectedTicket.order_id}</p>
                    </div>
                  )}
                  {selectedTicket.assigned_to && (
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">Assigned To</p>
                      <p className="font-medium">{selectedTicket.assigned_to}</p>
                    </div>
                  )}
                </div>

                {selectedTicket.resolution && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm font-medium text-green-700 mb-1">Resolution</p>
                    <p className="text-green-600">{selectedTicket.resolution}</p>
                  </div>
                )}

                {selectedTicket.status !== "resolved" && (
                  <>
                    <Separator />
                    <div>
                      <Label>Response / Resolution</Label>
                      <textarea className="w-full p-3 border rounded-lg h-24 mt-2" placeholder="Enter your response to the customer..." value={response} onChange={e => setResponse(e.target.value)} />
                    </div>
                  </>
                )}
              </div>
            )}
            <DialogFooter className="gap-2">
              {selectedTicket?.status !== "resolved" && (
                <>
                  {selectedTicket?.status === "open" && (
                    <Button variant="outline" onClick={handleAssign}><Clock className="w-4 h-4 mr-2" /> Start Working</Button>
                  )}
                  <Button onClick={handleResolve} disabled={!response.trim()} className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" /> Resolve Ticket
                  </Button>
                </>
              )}
              <Button variant="outline" onClick={() => setShowDetails(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
