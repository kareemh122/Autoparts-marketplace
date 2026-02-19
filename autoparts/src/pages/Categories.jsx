import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  ArrowRight,
  Cog,
  Disc,
  Car,
  Armchair,
  Lightbulb,
  Cpu,
  Droplet,
  Battery,
  Filter,
  Sparkles,
  Wrench,
  Shield,
  Circle,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

const iconMap = {
  Cog: Cog,
  Disc: Disc,
  Car: Car,
  Armchair: Armchair,
  Lightbulb: Lightbulb,
  Cpu: Cpu,
  Droplet: Droplet,
  Battery: Battery,
  Filter: Filter,
  Sparkles: Sparkles,
  Wrench: Wrench,
  Shield: Shield,
  Circle: Circle,
};

export default function Categories() {
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => base44.entities.Category.list("sort_order", 50),
  });

  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) return base44.entities.CartItem.filter({ user_id: user.id });
      } catch {
        return [];
      }
      return [];
    },
  });

  const { data: wishlistItems = [] } = useQuery({
    queryKey: ["wishlist-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) return base44.entities.Wishlist.filter({ user_id: user.id });
      } catch {
        return [];
      }
      return [];
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium mb-4">
              All Categories
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Browse Our Categories
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Explore our comprehensive collection of automotive parts and
              accessories. Find exactly what your vehicle needs.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-16">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                <div className="w-16 h-16 bg-slate-200 rounded-xl mb-4" />
                <div className="h-5 bg-slate-200 rounded mb-2" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <StaggerContainer
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            staggerDelay={0.05}
          >
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon] || Car;
              return (
                <StaggerItem key={category.id}>
                  <Link
                    to={`${createPageUrl("Products")}?category=${category.slug}`}
                  >
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group h-full"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mb-4 group-hover:from-blue-100 group-hover:to-blue-200 transition-colors">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>

                      <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                        {category.name_en}
                      </h3>

                      {category.name_ar && (
                        <p className="text-sm text-slate-500 mb-2" dir="rtl">
                          {category.name_ar}
                        </p>
                      )}

                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                        {category.description ||
                          `Browse ${category.name_en} products`}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-500">
                          {category.product_count || 0} Products
                        </span>
                        <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        {/* Stats Section */}
        <AnimatedSection delay={0.3} className="mt-20">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact our team and we'll help you find the exact parts you need
              for your vehicle.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to={createPageUrl("Contact")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Contact Us
                </motion.button>
              </Link>
              <Link to={createPageUrl("Products")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-blue-500/30 text-white font-semibold rounded-xl hover:bg-blue-500/40 transition-colors"
                >
                  View All Products
                </motion.button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
    </motion.div>
  );
}
