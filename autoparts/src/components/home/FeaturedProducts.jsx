import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { Heart, ShoppingCart, Star, ArrowRight, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AnimatedSection, StaggerContainer, StaggerItem, ScaleOnHover } from '@/components/ui/AnimatedSection';

export default function FeaturedProducts({ products = [], title = "Featured Products", showViewAll = true }) {
  const displayProducts = products.slice(0, 8);

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-medium text-amber-600">Hot Products</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
              {title}
            </h2>
          </div>
          {showViewAll && (
            <Link to={createPageUrl('Products')}>
              <Button variant="outline" className="rounded-full">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          )}
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
          {displayProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const discount = product.sale_price 
    ? Math.round((1 - product.sale_price / product.price) * 100)
    : 0;

  return (
    <ScaleOnHover scale={1.02}>
      <Link to={`${createPageUrl('ProductDetail')}?id=${product.id}`}>
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-slate-100">
            <img
              src={product.images?.[0] || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400'}
              alt={product.name_en}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {discount > 0 && (
                <Badge className="bg-red-500 text-white">
                  -{discount}%
                </Badge>
              )}
              {product.is_featured && (
                <Badge className="bg-amber-500 text-white">
                  Featured
                </Badge>
              )}
              {product.quantity <= product.low_stock_threshold && product.quantity > 0 && (
                <Badge variant="outline" className="bg-white/90 text-red-600 border-red-200">
                  Low Stock
                </Badge>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // Add to wishlist
                }}
              >
                <Heart className="w-4 h-4 text-slate-600 hover:text-red-500" />
              </motion.button>
            </div>

            {/* Quick Add Button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg h-10"
                onClick={(e) => {
                  e.preventDefault();
                  // Add to cart
                }}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating || 0)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-200'
                  }`}
                />
              ))}
              <span className="text-xs text-slate-500 ml-1">
                ({product.review_count || 0})
              </span>
            </div>

            <h3 className="font-semibold text-slate-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
              {product.name_en}
            </h3>

            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-blue-600">
                EGP {(product.sale_price || product.price).toLocaleString()}
              </span>
              {product.sale_price && (
                <span className="text-sm text-slate-400 line-through">
                  EGP {product.price.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </ScaleOnHover>
  );
}