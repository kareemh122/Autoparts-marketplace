import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bell, X, Package, Tag, ShoppingBag, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function NotificationBell() {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: notifications = [] } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      if (!user) return [];
      return base44.entities.Notification.filter({ user_id: user.id }, '-created_date', 20);
    },
    enabled: !!user,
  });

  const markAsReadMutation = useMutation({
    mutationFn: (id) => base44.entities.Notification.update(id, { is_read: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const iconMap = {
    order: Package,
    promo: Tag,
    product: ShoppingBag,
    system: AlertCircle
  };

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(!isOpen)}>
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-xs">
            {unreadCount}
          </Badge>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border z-50"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-bold text-slate-800">Notifications</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>

            <ScrollArea className="h-96">
              {notifications.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <Bell className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                  <p>No notifications</p>
                </div>
              ) : (
                <div className="divide-y">
                  {notifications.map(notif => {
                    const Icon = iconMap[notif.type] || AlertCircle;
                    return (
                      <div
                        key={notif.id}
                        className={`p-4 hover:bg-slate-50 cursor-pointer ${!notif.is_read ? 'bg-blue-50' : ''}`}
                        onClick={() => { markAsReadMutation.mutate(notif.id); if (notif.link) window.location.href = notif.link; }}
                      >
                        <div className="flex gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            notif.type === 'order' ? 'bg-blue-100' :
                            notif.type === 'promo' ? 'bg-amber-100' : 'bg-slate-100'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              notif.type === 'order' ? 'text-blue-600' :
                              notif.type === 'promo' ? 'text-amber-600' : 'text-slate-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-800 text-sm">{notif.title}</p>
                            <p className="text-sm text-slate-600">{notif.message}</p>
                            <p className="text-xs text-slate-400 mt-1">{new Date(notif.created_date).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}