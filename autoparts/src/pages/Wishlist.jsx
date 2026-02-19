import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function Wishlist() {
  const queryClient = useQueryClient();

  const { data: wishlistItems = [], isLoading } = useQuery({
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

  const removeFromWishlistMutation = useMutation({
    mutationFn: (id) => base44.entities.Wishlist.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist-items"] });
      toast.success("Removed from wishlist");
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async (item) => {
      const user = await base44.auth.me();
      if (!user) throw new Error("Please login");

      const existingCartItem = cartItems.find(
        (c) => c.product_id === item.product_id,
      );
      if (existingCartItem) {
        return base44.entities.CartItem.update(existingCartItem.id, {
          quantity: existingCartItem.quantity + 1,
        });
      }

      return base44.entities.CartItem.create({
        user_id: user.id,
        product_id: item.product_id,
        product_name: item.product_name,
        product_image: item.product_image,
        product_price: item.product_price,
        quantity: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Added to cart!");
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

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            My Wishlist
          </h1>
          <p className="text-slate-600 mb-8">
            {wishlistItems.length} items saved
          </p>
        </AnimatedSection>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 animate-pulse">
                <div className="aspect-square bg-slate-200 rounded-xl mb-4" />
                <div className="h-4 bg-slate-200 rounded mb-2" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : wishlistItems.length === 0 ? (
          <AnimatedSection className="text-center py-20 bg-white rounded-2xl">
            <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-slate-600 mb-6">
              Save items you love by clicking the heart icon
            </p>
            <Link to={createPageUrl("Products")}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Browse Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>
        ) : (
          <StaggerContainer
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            staggerDelay={0.05}
          >
            <AnimatePresence>
              {wishlistItems.map((item) => (
                <StaggerItem key={item.id}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
                  >
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <Link
                        to={`${createPageUrl("ProductDetail")}?id=${item.product_id}`}
                      >
                        <img
                          src={
                            item.product_image ||
                            "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400"
                          }
                          alt={item.product_name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </Link>

                      <button
                        onClick={() =>
                          removeFromWishlistMutation.mutate(item.id)
                        }
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <Heart className="w-4 h-4 fill-red-500" />
                      </button>
                    </div>

                    <div className="p-4">
                      <Link
                        to={`${createPageUrl("ProductDetail")}?id=${item.product_id}`}
                      >
                        <h3 className="font-semibold text-slate-800 line-clamp-2 hover:text-blue-600 transition-colors mb-2">
                          {item.product_name}
                        </h3>
                      </Link>

                      <p className="text-lg font-bold text-blue-600 mb-4">
                        EGP {item.product_price?.toLocaleString()}
                      </p>

                      <Button
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        onClick={() => addToCartMutation.mutate(item)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </AnimatePresence>
          </StaggerContainer>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
