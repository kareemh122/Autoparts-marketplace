import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import RecommendedProducts from "@/components/RecommendedProducts";

export default function Cart() {
  const queryClient = useQueryClient();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);

  const { data: cartItems = [], isLoading } = useQuery({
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

  const { data: promoCodes = [] } = useQuery({
    queryKey: ["promo-codes"],
    queryFn: () => base44.entities.PromoCode.filter({ is_active: true }),
  });

  const updateQuantityMutation = useMutation({
    mutationFn: ({ id, quantity }) =>
      base44.entities.CartItem.update(id, { quantity }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["cart-items"] }),
  });

  const removeItemMutation = useMutation({
    mutationFn: (id) => base44.entities.CartItem.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Item removed from cart");
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      await Promise.all(
        cartItems.map((item) => base44.entities.CartItem.delete(item.id)),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Cart cleared");
    },
  });

  const applyPromoCode = () => {
    const promo = promoCodes.find(
      (p) => p.code.toLowerCase() === promoCode.toLowerCase(),
    );
    if (promo) {
      setAppliedPromo(promo);
      toast.success(`Promo code "${promo.code}" applied!`);
    } else {
      toast.error("Invalid promo code");
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0,
  );

  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === "percentage") {
      discount = subtotal * (appliedPromo.value / 100);
      if (appliedPromo.max_discount) {
        discount = Math.min(discount, appliedPromo.max_discount);
      }
    } else if (appliedPromo.type === "fixed") {
      discount = appliedPromo.value;
    }
  }

  const shipping = subtotal >= 1000 ? 0 : 50;
  const total = subtotal - discount + shipping;
  const deposit = total * 0.25;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-white rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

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
            Shopping Cart
          </h1>
          <p className="text-slate-600 mb-8">
            {cartItems.length} items in your cart
          </p>
        </AnimatedSection>

        {cartItems.length === 0 ? (
          <AnimatedSection className="text-center py-20 bg-white rounded-2xl">
            <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-slate-600 mb-6">
              Add some products to get started
            </p>
            <Link to={createPageUrl("Products")}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Continue Shopping
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600">Products</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => clearCartMutation.mutate()}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Cart
                </Button>
              </div>

              <StaggerContainer className="space-y-4" staggerDelay={0.05}>
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <StaggerItem key={item.id}>
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="flex gap-4 p-4 bg-white rounded-xl border border-slate-100"
                      >
                        <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                          <img
                            src={
                              item.product_image ||
                              "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=200"
                            }
                            alt={item.product_name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <Link
                            to={`${createPageUrl("ProductDetail")}?id=${item.product_id}`}
                          >
                            <h3 className="font-semibold text-slate-800 hover:text-blue-600 transition-colors line-clamp-2">
                              {item.product_name}
                            </h3>
                          </Link>
                          <p className="text-lg font-bold text-blue-600 mt-1">
                            EGP {item.product_price?.toLocaleString()}
                          </p>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border rounded-lg">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() =>
                                  updateQuantityMutation.mutate({
                                    id: item.id,
                                    quantity: Math.max(1, item.quantity - 1),
                                  })
                                }
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="w-8 text-center text-sm">
                                {item.quantity}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() =>
                                  updateQuantityMutation.mutate({
                                    id: item.id,
                                    quantity: item.quantity + 1,
                                  })
                                }
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
                              onClick={() => removeItemMutation.mutate(item.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="text-right hidden sm:block">
                          <p className="font-bold text-slate-800">
                            EGP{" "}
                            {(
                              item.product_price * item.quantity
                            ).toLocaleString()}
                          </p>
                        </div>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </AnimatePresence>
              </StaggerContainer>
            </div>

            {/* Order Summary */}
            <AnimatedSection delay={0.2} className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 sticky top-24">
                <h2 className="text-xl font-bold text-slate-800 mb-6">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button variant="outline" onClick={applyPromoCode}>
                      <Tag className="w-4 h-4" />
                    </Button>
                  </div>
                  {appliedPromo && (
                    <div className="mt-2 p-2 bg-green-50 rounded-lg text-green-700 text-sm flex justify-between items-center">
                      <span>"{appliedPromo.code}" applied</span>
                      <button
                        onClick={() => setAppliedPromo(null)}
                        className="text-green-800 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Totals */}
                <div className="space-y-3 py-4 border-t border-b border-slate-100">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>EGP {subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-EGP {discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `EGP ${shipping}`}</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-slate-800 py-4">
                  <span>Total</span>
                  <span>EGP {total.toLocaleString()}</span>
                </div>

                {/* Deposit Notice */}
                <div className="p-4 bg-amber-50 rounded-xl mb-6">
                  <p className="text-sm text-amber-800">
                    <strong>25% Deposit Required:</strong> EGP{" "}
                    {deposit.toLocaleString()}
                  </p>
                  <p className="text-xs text-amber-600 mt-1">
                    Pay the remaining EGP {(total - deposit).toLocaleString()}{" "}
                    on delivery
                  </p>
                </div>

                <Link to={createPageUrl("Checkout")}>
                  <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-lg">
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 mt-6">
                  <div className="text-center p-2">
                    <Truck className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500">Free Shipping</p>
                  </div>
                  <div className="text-center p-2">
                    <ShieldCheck className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500">Secure</p>
                  </div>
                  <div className="text-center p-2">
                    <CreditCard className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500">Easy Pay</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        )}

        {/* Cross-sell Recommendations */}
        {cartItems.length > 0 && (
          <div className="mt-12">
            <RecommendedProducts title="Complete Your Order" limit={4} />
          </div>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
