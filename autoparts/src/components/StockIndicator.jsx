import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Flame, TrendingUp } from 'lucide-react';

export default function StockIndicator({ quantity, soldCount = 0 }) {
  // Determine urgency level
  const getUrgency = () => {
    if (quantity <= 3) return { level: 'critical', text: `Only ${quantity} left!`, color: 'red' };
    if (quantity <= 10) return { level: 'low', text: `Only ${quantity} in stock`, color: 'orange' };
    if (quantity <= 20) return { level: 'medium', text: 'Limited stock', color: 'amber' };
    return { level: 'normal', text: 'In stock', color: 'green' };
  };

  const urgency = getUrgency();

  const colorClasses = {
    red: 'bg-red-50 border-red-200 text-red-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    green: 'bg-green-50 border-green-200 text-green-700',
  };

  const iconColors = {
    red: 'text-red-500',
    orange: 'text-orange-500',
    amber: 'text-amber-500',
    green: 'text-green-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-2"
    >
      {/* Stock status */}
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium ${colorClasses[urgency.color]}`}>
        {urgency.level === 'critical' && (
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.5, repeat: Infinity }}>
            <AlertTriangle className={`w-4 h-4 ${iconColors[urgency.color]}`} />
          </motion.div>
        )}
        {urgency.level === 'low' && <Flame className={`w-4 h-4 ${iconColors[urgency.color]}`} />}
        {urgency.level === 'medium' && <AlertTriangle className={`w-4 h-4 ${iconColors[urgency.color]}`} />}
        {urgency.text}
      </div>

      {/* Social proof - sold count */}
      {soldCount > 50 && (
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <TrendingUp className="w-4 h-4 text-blue-500" />
          <span className="font-medium">{soldCount.toLocaleString()}</span> sold this month
        </div>
      )}

      {/* Progress bar for critical/low stock */}
      {(urgency.level === 'critical' || urgency.level === 'low') && (
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (quantity / 20) * 100)}%` }}
            transition={{ duration: 0.8 }}
            className={`h-full ${urgency.color === 'red' ? 'bg-red-500' : 'bg-orange-500'}`}
          />
        </div>
      )}
    </motion.div>
  );
}
