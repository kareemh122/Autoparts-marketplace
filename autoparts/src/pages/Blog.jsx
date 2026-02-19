import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  Search,
  X,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: articles = [] } = useQuery({
    queryKey: ["articles"],
    queryFn: () =>
      base44.entities.Article.filter(
        { is_published: true },
        "-published_at",
        50,
      ),
  });

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      !searchQuery ||
      article.title_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt_en?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = articles.filter((a) => a.is_featured).slice(0, 3);
  const categories = [
    "car-care",
    "diy-guide",
    "buying-guide",
    "maintenance",
    "seasonal",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white mb-4">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Knowledge Hub</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              AutoParts Blog
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Expert advice, maintenance tips, and buying guides for your
              vehicle
            </p>
          </AnimatedSection>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Search & Filter */}
        <AnimatedSection className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                onClick={() => setSelectedCategory("all")}
              >
                All
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className="capitalize whitespace-nowrap"
                >
                  {cat.replace("-", " ")}
                </Button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <AnimatedSection className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`${createPageUrl("BlogDetail")}?slug=${article.slug}`}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border"
                  >
                    <div className="aspect-video bg-slate-200 overflow-hidden">
                      <img
                        src={
                          article.featured_image ||
                          "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"
                        }
                        alt={article.title_en}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <Badge className="mb-3 capitalize">
                        {article.category?.replace("-", " ")}
                      </Badge>
                      <h3 className="font-bold text-slate-800 mb-2 line-clamp-2">
                        {article.title_en}
                      </h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                        {article.excerpt_en}
                      </p>
                      <div className="flex items-center text-sm text-slate-500">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{article.reading_time || 5} min read</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* All Articles */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            All Articles
          </h2>
          <StaggerContainer
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            staggerDelay={0.05}
          >
            {filteredArticles.map((article) => (
              <StaggerItem key={article.id}>
                <Link
                  to={`${createPageUrl("BlogDetail")}?slug=${article.slug}`}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border h-full"
                  >
                    <div className="aspect-video bg-slate-200 overflow-hidden">
                      <img
                        src={
                          article.featured_image ||
                          "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400"
                        }
                        alt={article.title_en}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary" className="capitalize">
                          {article.category?.replace("-", " ")}
                        </Badge>
                        {article.is_featured && (
                          <Badge className="bg-amber-500">Featured</Badge>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-600">
                        {article.title_en}
                      </h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                        {article.excerpt_en}
                      </p>
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.reading_time || 5} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(
                              article.published_at || article.created_date,
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
