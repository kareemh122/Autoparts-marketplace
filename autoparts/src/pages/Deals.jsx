import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Flame, Clock, Percent, Gift, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function Deals() {
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["sale-products"],
    queryFn: async () => {
      const allProducts = await base44.entities.Product.filter(
        { is_active: true },
        "-sold_count",
        100,
      );
      return allProducts.filter((p) => p.sale_price && p.sale_price < p.price);
    },
  });

  const { data: promoCodes = [] } = useQuery({
    queryKey: ["promo-codes"],
    queryFn: () => base44.entities.PromoCode.filter({ is_active: true }),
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

  const addToCartMutation = useMutation({
    mutationFn: async (product) => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login");

      const existingItem = cartItems.find(
        (item) => item.product_id === product.id,
      );
      if (existingItem) {
        return base44.entities.CartItem.update(existingItem.id, {
          quantity: existingItem.quantity + 1,
        });
      }
      return base44.entities.CartItem.create({
        user_id: user.id,
        product_id: product.id,
        product_name: product.name_en,
        product_image: product.images?.[0],
        product_price: product.sale_price || product.price,
        quantity: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Added to cart!");
    },
  });

  const addToWishlistMutation = useMutation({
    mutationFn: async (product) => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login");

      const existingItem = wishlistItems.find(
        (item) => item.product_id === product.id,
      );
      if (existingItem) {
        return base44.entities.Wishlist.delete(existingItem.id);
      }
      return base44.entities.Wishlist.create({
        user_id: user.id,
        product_id: product.id,
        product_name: product.name_en,
        product_image: product.images?.[0],
        product_price: product.sale_price || product.price,
      });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-items"] }),
  });

  const wishlistIds = wishlistItems.map((item) => item.product_id);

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

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-red-600 via-orange-500 to-amber-500 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <AnimatedSection>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6"
            >
              <Flame className="w-5 h-5" />
              <span className="font-semibold">Hot Deals</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Mega Sale Event
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Save up to 50% on premium automotive parts and accessories.
              Limited time offers!
            </p>

            {/* Countdown */}
            <div className="flex justify-center gap-4 mb-8">
              {[
                { value: "02", label: "Days" },
                { value: "14", label: "Hours" },
                { value: "36", label: "Mins" },
                { value: "52", label: "Secs" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl md:text-3xl font-bold">
                    {item.value}
                  </div>
                  <span className="text-sm text-white/80 mt-1 block">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Promo Codes */}
      {promoCodes.length > 0 && (
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4">
            <AnimatedSection>
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                <Gift className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span className="font-medium text-slate-800 whitespace-nowrap">
                  Active Codes:
                </span>
                {promoCodes.map((promo) => (
                  <motion.button
                    key={promo.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      navigator.clipboard.writeText(promo.code);
                      toast.success(`Code "${promo.code}" copied!`);
                    }}
                    className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full font-mono font-bold text-sm whitespace-nowrap hover:bg-amber-200 transition-colors"
                  >
                    {promo.code} →{" "}
                    {promo.type === "percentage"
                      ? `${promo.value}% OFF`
                      : `EGP ${promo.value} OFF`}
                  </motion.button>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      <main className="max-w-7xl mx-auto px-4 py-12">
        <AnimatedSection className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Products on Sale
              </h2>
              <p className="text-slate-600">
                {products.length} deals available
              </p>
            </div>
          </div>
        </AnimatedSection>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 animate-pulse">
                <div className="aspect-square bg-slate-200 rounded-xl mb-4" />
                <div className="h-4 bg-slate-200 rounded mb-2" />
                <div className="h-4 bg-slate-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <Percent className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              No Active Deals
            </h3>
            <p className="text-slate-600">
              Check back soon for amazing offers!
            </p>
          </div>
        ) : (
          <StaggerContainer
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            staggerDelay={0.05}
          >
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard
                  product={product}
                  onAddToCart={() => addToCartMutation.mutate(product)}
                  onAddToWishlist={() => addToWishlistMutation.mutate(product)}
                  isInWishlist={wishlistIds.includes(product.id)}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
