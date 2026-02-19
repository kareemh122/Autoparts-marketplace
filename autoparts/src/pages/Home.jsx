import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoSection from "@/components/home/PromoSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function Home() {
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => base44.entities.Category.list("sort_order", 20),
  });

  const { data: featuredProducts = [] } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () =>
      base44.entities.Product.filter({ is_featured: true }, "-sold_count", 8),
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ["all-products"],
    queryFn: () => base44.entities.Product.list("-created_date", 8),
  });

  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) {
          return base44.entities.CartItem.filter({ user_id: user.id });
        }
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
        if (user) {
          return base44.entities.Wishlist.filter({ user_id: user.id });
        }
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
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white"
    >
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
      />

      <main>
        <HeroSection />

        <CategoryGrid categories={categories} />

        <FeaturedProducts
          products={featuredProducts}
          title="Featured Products"
        />

        <PromoSection />

        <FeaturedProducts products={allProducts} title="New Arrivals" />

        <TestimonialsSection />
      </main>

      <Footer />
    </motion.div>
  );
}
