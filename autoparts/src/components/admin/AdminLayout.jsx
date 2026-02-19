import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Star, 
  Tag, Settings, LogOut, Car, Menu, X, MessageSquare, BarChart3, BookOpen,
  Shield, AlertCircle, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

export default function AdminLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['admin-user'],
    queryFn: () => base44.auth.me(),
  });

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', page: 'AdminDashboard' },
    { icon: Package, label: 'Products', page: 'AdminProducts' },
    { icon: ShoppingCart, label: 'Orders', page: 'AdminOrders' },
    { icon: Users, label: 'Customers', page: 'AdminCustomers' },
    { icon: MessageSquare, label: 'Tickets', page: 'AdminTickets' },
    { icon: Star, label: 'Reviews', page: 'AdminReviews' },
    { icon: Tag, label: 'Promo Codes', page: 'AdminPromoCodes' },
    { icon: BookOpen, label: 'Articles', page: 'AdminArticles' },
    { icon: FileText, label: 'Reports', page: 'AdminReports' },
    { icon: Shield, label: 'Audit Logs', page: 'AdminAuditLogs' },
    { icon: BarChart3, label: 'Analytics', page: 'AdminAnalytics' },
    { icon: Settings, label: 'Settings', page: 'AdminSettings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            
            <Link to={createPageUrl('AdminDashboard')} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-slate-800">AutoParts Admin</h1>
                <p className="text-xs text-slate-500">Management Panel</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Badge variant="outline" className="capitalize">
              {user?.role || 'Admin'}
            </Badge>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-800">{user?.full_name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => base44.auth.logout()}
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-slate-200 min-h-screen sticky top-16">
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => (
              <Link key={item.page} to={createPageUrl(item.page)}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors group"
                >
                  <item.icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600" />
                  <span className="font-medium text-slate-700 group-hover:text-blue-600">
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t">
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" className="w-full">
                View Customer Site
              </Button>
            </Link>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        {isMobileMenuOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 lg:hidden shadow-xl"
            >
              <div className="flex justify-between items-center p-4 border-b">
                <span className="font-bold text-lg">Menu</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <nav className="p-4 space-y-2">
                {menuItems.map((item) => (
                  <Link 
                    key={item.page} 
                    to={createPageUrl(item.page)}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50">
                      <item.icon className="w-5 h-5 text-slate-600" />
                      <span className="font-medium text-slate-700">{item.label}</span>
                    </div>
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}