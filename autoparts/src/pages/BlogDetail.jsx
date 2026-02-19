import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Clock,
  Calendar,
  User,
  Share2,
  Facebook,
  Twitter,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function BlogDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get("slug");

  const { data: article } = useQuery({
    queryKey: ["article", slug],
    queryFn: () =>
      base44.entities.Article.filter({ slug, is_published: true }).then(
        (res) => res[0],
      ),
    enabled: !!slug,
  });

  const { data: relatedArticles = [] } = useQuery({
    queryKey: ["related-articles"],
    queryFn: () =>
      base44.entities.Article.filter(
        { is_published: true },
        "-published_at",
        3,
      ),
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: ["article-products"],
    queryFn: async () => {
      if (!article?.related_products?.length) return [];
      return base44.entities.Product.filter(
        { is_active: true },
        "-sold_count",
        4,
      );
    },
    enabled: !!article,
  });

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold">Article not found</h2>
          <Link to={createPageUrl("Blog")}>
            <Button className="mt-4">Browse Articles</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white"
    >
      <Header />

      <article className="max-w-4xl mx-auto px-4 py-12">
        <AnimatedSection>
          <Badge className="mb-4 capitalize">
            {article.category?.replace("-", " ")}
          </Badge>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            {article.title_en}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-8">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{article.author_name || "AutoParts Team"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(
                  article.published_at || article.created_date,
                ).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.reading_time || 5} min read</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          {article.featured_image && (
            <img
              src={article.featured_image}
              alt={article.title_en}
              className="w-full h-96 object-cover rounded-2xl mb-8"
            />
          )}
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="prose max-w-none mb-12">
            {article.content_en?.split("\n").map((paragraph, i) => (
              <p key={i} className="mb-4 text-slate-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </AnimatedSection>

        {/* Share Buttons */}
        <div className="flex items-center gap-4 py-6 border-t border-b">
          <span className="text-slate-600 font-medium">Share:</span>
          <Button variant="outline" size="sm">
            <Facebook className="w-4 h-4 mr-2" />
            Facebook
          </Button>
          <Button variant="outline" size="sm">
            <Twitter className="w-4 h-4 mr-2" />
            Twitter
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Copy Link
          </Button>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="my-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              You May Also Like
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles
                .filter((a) => a.id !== article.id)
                .slice(0, 3)
                .map((a) => (
                  <Link
                    key={a.id}
                    to={`${createPageUrl("BlogDetail")}?slug=${a.slug}`}
                  >
                    <div className="bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-colors">
                      <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2">
                        {a.title_en}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {a.excerpt_en}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </motion.div>
  );
}
