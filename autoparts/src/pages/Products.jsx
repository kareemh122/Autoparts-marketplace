import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Grid, List, Search, ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import ProductFilters from "@/components/products/ProductFilters";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function Products() {
  const queryClient = useQueryClient();
  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get("search") || "";
  const categorySlug = urlParams.get("category") || "";

  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [filters, setFilters] = useState({});

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => base44.entities.Category.list("sort_order", 20),
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () =>
      base44.entities.Product.filter({ is_active: true }, "-created_date", 100),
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

  const addToCartMutation = useMutation({
    mutationFn: async (product) => {
      const user = await base44.auth.me();
      if (!user) {
        throw new Error("Please login to add items to cart");
      }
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
    onError: (error) => {
      toast.error(error.message || "Failed to add to cart");
    },
  });

  const addToWishlistMutation = useMutation({
    mutationFn: async (product) => {
      const user = await base44.auth.me();
      if (!user) {
        throw new Error("Please login to add items to wishlist");
      }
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist-items"] });
    },
  });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (localSearch) {
      const search = localSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name_en?.toLowerCase().includes(search) ||
          p.name_ar?.toLowerCase().includes(search) ||
          p.sku?.toLowerCase().includes(search),
      );
    }

    // Category filter
    if (filters.categories?.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category_id));
    }

    // Price filter
    if (filters.priceMin != null) {
      result = result.filter(
        (p) => (p.sale_price || p.price) >= filters.priceMin,
      );
    }
    if (filters.priceMax != null) {
      result = result.filter(
        (p) => (p.sale_price || p.price) <= filters.priceMax,
      );
    }

    // Stock filter
    if (filters.inStock) {
      result = result.filter((p) => p.quantity > 0);
    }

    // Sale filter
    if (filters.onSale) {
      result = result.filter((p) => p.sale_price && p.sale_price < p.price);
    }

    // Rating filter
    if (filters.minRating) {
      result = result.filter((p) => (p.rating || 0) >= filters.minRating);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort(
          (a, b) => (a.sale_price || a.price) - (b.sale_price || b.price),
        );
        break;
      case "price-desc":
        result.sort(
          (a, b) => (b.sale_price || b.price) - (a.sale_price || a.price),
        );
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "popular":
        result.sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0));
        break;
      case "newest":
      default:
        // Already sorted by created_date
        break;
    }

    return result;
  }, [products, localSearch, filters, sortBy]);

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

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <AnimatedSection className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                All Products
              </h1>
              <p className="text-slate-600 mt-1">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {/* Search */}
            <div className="flex gap-4 items-center">
              <div className="relative w-full md:w-64">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                {localSearch && (
                  <button
                    onClick={() => setLocalSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <ProductFilters
              categories={categories}
              onFilterChange={setFilters}
              activeFilters={filters}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort & View Options */}
            <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl border border-slate-100">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-4 animate-pulse"
                  >
                    <div className="aspect-square bg-slate-200 rounded-xl mb-4" />
                    <div className="h-4 bg-slate-200 rounded mb-2" />
                    <div className="h-4 bg-slate-200 rounded w-2/3" />
                  </div>
                ))}
              </div>
            )}

            {/* Products */}
            {!isLoading && filteredProducts.length > 0 && (
              <StaggerContainer
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
                staggerDelay={0.05}
              >
                {filteredProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard
                      product={product}
                      onAddToCart={() => addToCartMutation.mutate(product)}
                      onAddToWishlist={() =>
                        addToWishlistMutation.mutate(product)
                      }
                      isInWishlist={wishlistIds.includes(product.id)}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {/* Empty State */}
            {!isLoading && filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
                  <Search className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  No products found
                </h3>
                <p className="text-slate-600 mb-6">
                  Try adjusting your search or filters
                </p>
                <Button
                  onClick={() => {
                    setLocalSearch("");
                    setFilters({});
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
