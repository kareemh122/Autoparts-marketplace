import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, Filter } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function SearchResults() {
  const queryClient = useQueryClient();
  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get("q") || "";

  const { data: products = [] } = useQuery({
    queryKey: ["search-products"],
    queryFn: () =>
      base44.entities.Product.filter({ is_active: true }, "-sold_count", 200),
  });

  const { data: articles = [] } = useQuery({
    queryKey: ["search-articles"],
    queryFn: () =>
      base44.entities.Article.filter(
        { is_published: true },
        "-published_at",
        50,
      ),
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
      if (existingItem) return base44.entities.Wishlist.delete(existingItem.id);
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

  const searchResults = useMemo(() => {
    const query = searchQuery.toLowerCase();
    const matchedProducts = products.filter(
      (p) =>
        p.name_en?.toLowerCase().includes(query) ||
        p.description_en?.toLowerCase().includes(query) ||
        p.sku?.toLowerCase().includes(query),
    );
    const matchedArticles = articles.filter(
      (a) =>
        a.title_en?.toLowerCase().includes(query) ||
        a.excerpt_en?.toLowerCase().includes(query),
    );
    return { products: matchedProducts, articles: matchedArticles };
  }, [products, articles, searchQuery]);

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
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-2">
            <Search className="w-6 h-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-800">
              Search Results
            </h1>
          </div>
          <p className="text-slate-600 mb-8">
            Found {searchResults.products.length} products and{" "}
            {searchResults.articles.length} articles for "{searchQuery}"
          </p>
        </AnimatedSection>

        {/* Products */}
        {searchResults.products.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Products ({searchResults.products.length})
            </h2>
            <StaggerContainer
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
              staggerDelay={0.05}
            >
              {searchResults.products.map((product) => (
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
          </div>
        )}

        {/* Articles */}
        {searchResults.articles.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Articles ({searchResults.articles.length})
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {searchResults.articles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-xl p-4 border hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-slate-800 mb-2">
                    {article.title_en}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {article.excerpt_en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {searchResults.products.length === 0 &&
          searchResults.articles.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl">
              <Search className="w-16 h-16 mx-auto text-slate-300 mb-4" />
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                No results found
              </h2>
              <p className="text-slate-600">
                Try different keywords or browse our categories
              </p>
            </div>
          )}
      </main>

      <Footer />
    </motion.div>
  );
}
