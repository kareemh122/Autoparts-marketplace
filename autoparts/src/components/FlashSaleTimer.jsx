import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FlashSaleTimer({ productId, expiresIn = 3600 }) {
  const [timeLeft, setTimeLeft] = useState(expiresIn);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  if (timeLeft <= 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-red-600 to-orange-500 rounded-lg p-3 text-white"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 animate-pulse" />
          <span className="font-bold text-sm">FLASH SALE!</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-lg font-bold">
          <Clock className="w-4 h-4 mr-1" />
          <span className="bg-white/20 rounded px-2 py-0.5">{String(hours).padStart(2, '0')}</span>
          <span>:</span>
          <span className="bg-white/20 rounded px-2 py-0.5">{String(minutes).padStart(2, '0')}</span>
          <span>:</span>
          <span className="bg-white/20 rounded px-2 py-0.5">{String(seconds).padStart(2, '0')}</span>
        </div>
      </div>
    </motion.div>
  );
}

// Banner version for home page
export function FlashSaleBanner() {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 rounded-2xl p-6 text-white relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-yellow-300 rounded-full blur-3xl animate-pulse delay-150" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Flame className="w-8 h-8 animate-bounce" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">🔥 Flash Sale Live!</h3>
            <p className="text-white/80">Up to 30% off on selected brake parts</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-xs text-white/70 mb-1">Ends in:</p>
            <div className="flex items-center gap-1 font-mono text-2xl font-bold">
              <span className="bg-white/20 rounded-lg px-3 py-1">{String(hours).padStart(2, '0')}</span>
              <span className="text-xl">:</span>
              <span className="bg-white/20 rounded-lg px-3 py-1">{String(minutes).padStart(2, '0')}</span>
              <span className="text-xl">:</span>
              <span className="bg-white/20 rounded-lg px-3 py-1">{String(seconds).padStart(2, '0')}</span>
            </div>
          </div>
          <Link
            to="/Deals"
            className="bg-white text-red-600 font-bold px-6 py-3 rounded-lg flex items-center gap-1 hover:bg-white/90 transition-colors"
          >
            Shop Now <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
