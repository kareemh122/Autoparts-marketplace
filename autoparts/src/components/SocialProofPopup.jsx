import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, CheckCircle } from 'lucide-react';
import { mockProducts } from '@/api/mockData';

// Generate realistic-looking purchase notifications from actual products
const generateNotifications = () => {
  const customers = [
    { name: 'Ahmed H.', city: 'Cairo' },
    { name: 'Mohamed A.', city: 'Alexandria' },
    { name: 'Khaled S.', city: 'Giza' },
    { name: 'Omar M.', city: 'Tanta' },
    { name: 'Youssef K.', city: 'Mansoura' },
    { name: 'Hassan F.', city: 'Aswan' },
    { name: 'Ali R.', city: 'Luxor' },
    { name: 'Ibrahim N.', city: 'Port Said' },
    { name: 'Mahmoud T.', city: 'Suez' },
    { name: 'Amr B.', city: 'Ismailia' },
  ];
  
  const times = ['Just now', '1 minute ago', '2 minutes ago', '3 minutes ago', '5 minutes ago'];
  
  return mockProducts.slice(0, 15).map((product, i) => ({
    name: customers[i % customers.length].name,
    product: product.name_en,
    city: customers[i % customers.length].city,
    time: times[i % times.length],
    image: product.images?.[0]
  }));
};

const notifications = generateNotifications();

export default function SocialProofPopup() {
  const [currentNotification, setCurrentNotification] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let notificationIndex = 0;
    
    const showNotification = () => {
      setCurrentNotification(notifications[notificationIndex]);
      setIsVisible(true);
      notificationIndex = (notificationIndex + 1) % notifications.length;
      
      setTimeout(() => setIsVisible(false), 5000);
    };

    // Show first notification after 8 seconds
    const initialTimeout = setTimeout(showNotification, 8000);
    
    // Then show every 20 seconds
    const interval = setInterval(showNotification, 20000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && currentNotification && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="fixed bottom-24 left-6 z-40 bg-white rounded-xl shadow-2xl p-4 max-w-sm border border-slate-200 overflow-hidden"
        >
          {/* Animated gradient border */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 opacity-10 animate-pulse" />
          
          <button 
            onClick={() => setIsVisible(false)} 
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 z-10"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-start gap-3 relative z-10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-800">{currentNotification.name}</p>
              <p className="text-sm text-slate-600">
                just purchased{' '}
                <span className="font-semibold text-blue-600">
                  {currentNotification.product}
                </span>
              </p>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                {currentNotification.city} • {currentNotification.time}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}