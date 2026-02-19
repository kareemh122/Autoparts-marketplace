import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { Timer, ArrowRight, Percent, Gift, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

export default function PromoSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Flash Sale Banner */}
          <AnimatedSection direction="left">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 lg:p-10 h-full min-h-[300px]"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuNCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L3N2Zz4=')]" />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm mb-4">
                    <Zap className="w-4 h-4" />
                    <span>Flash Sale</span>
                  </div>
                  
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    Up to 50% OFF<br />Brake Parts
                  </h3>

                  {/* Countdown */}
                  <div className="flex gap-3 mb-6">
                    {[
                      { value: timeLeft.hours, label: 'Hours' },
                      { value: timeLeft.minutes, label: 'Mins' },
                      { value: timeLeft.seconds, label: 'Secs' },
                    ].map((item, i) => (
                      <div key={i} className="text-center">
                        <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold text-white">
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <span className="text-xs text-blue-200 mt-1 block">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link to={createPageUrl('Deals')}>
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold h-12 px-6">
                    Shop Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Decorative Element */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -right-20 -bottom-20 w-64 h-64 border-4 border-white/10 rounded-full"
              />
            </motion.div>
          </AnimatedSection>

          {/* Two Smaller Banners */}
          <div className="space-y-6">
            <AnimatedSection direction="right" delay={0.1}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 p-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-white/90 mb-2">
                      <Gift className="w-5 h-5" />
                      <span className="text-sm font-medium">Special Offer</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Free Shipping
                    </h3>
                    <p className="text-white/80 mb-4">On orders over EGP 1,000</p>
                    <Link to={createPageUrl('Products')}>
                      <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                        Shop Now
                      </Button>
                    </Link>
                  </div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="hidden sm:block"
                  >
                    <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <span className="text-4xl">🚚</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-800 to-slate-700 p-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-slate-300 mb-2">
                      <Percent className="w-5 h-5" />
                      <span className="text-sm font-medium">Use Code</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      WELCOME10
                    </h3>
                    <p className="text-slate-400 mb-4">Get 10% off your first order</p>
                    <Link to={createPageUrl('Products')}>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        Apply Code
                      </Button>
                    </Link>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="hidden sm:block"
                  >
                    <div className="text-6xl font-bold text-white/10">
                      10%
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}