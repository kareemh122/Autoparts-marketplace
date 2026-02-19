import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScaleOnHover } from '@/components/ui/AnimatedSection';

export default function ProductCard({ product, onAddToCart, onAddToWishlist, isInWishlist = false }) {
  const discount = product.sale_price 
    ? Math.round((1 - product.sale_price / product.price) * 100)
    : 0;

  return (
    <ScaleOnHover scale={1.02}>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <Link to={`${createPageUrl('ProductDetail')}?id=${product.id}`}>
            <img
              src={product.images?.[0] || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400'}
              alt={product.name_en}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </Link>
          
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
            {product.quantity === 0 && (
              <Badge variant="outline" className="bg-slate-900/90 text-white border-0">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`w-9 h-9 rounded-full shadow-lg flex items-center justify-center transition-colors ${
                isInWishlist 
                  ? 'bg-red-50 text-red-500' 
                  : 'bg-white hover:bg-red-50 text-slate-600 hover:text-red-500'
              }`}
              onClick={(e) => {
                e.preventDefault();
                onAddToWishlist?.(product);
              }}
            >
              <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-red-500' : ''}`} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors"
            >
              <Link to={`${createPageUrl('ProductDetail')}?id=${product.id}`}>
                <Eye className="w-4 h-4 text-slate-600 hover:text-blue-500" />
              </Link>
            </motion.button>
          </div>

          {/* Quick Add Button */}
          {product.quantity > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg h-10"
                onClick={(e) => {
                  e.preventDefault();
                  onAddToCart?.(product);
                }}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <Link to={`${createPageUrl('ProductDetail')}?id=${product.id}`}>
          <div className="p-4">
            {/* Rating */}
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

            {/* Name */}
            <h3 className="font-semibold text-slate-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors min-h-[48px]">
              {product.name_en}
            </h3>

            {/* SKU */}
            <p className="text-xs text-slate-400 mb-2">SKU: {product.sku}</p>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-blue-600">
                EGP {(product.sale_price || product.price)?.toLocaleString()}
              </span>
              {product.sale_price && (
                <span className="text-sm text-slate-400 line-through">
                  EGP {product.price?.toLocaleString()}
                </span>
              )}
            </div>

            {/* Sold Count */}
            {product.sold_count > 0 && (
              <p className="text-xs text-slate-500 mt-2">
                {product.sold_count} sold
              </p>
            )}
          </div>
        </Link>
      </div>
    </ScaleOnHover>
  );
}