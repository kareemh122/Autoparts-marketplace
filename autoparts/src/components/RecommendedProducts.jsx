import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/components/products/ProductCard';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';

export default function RecommendedProducts({ title = "You May Also Like", currentProductId, categoryId, limit = 4 }) {
  const { data: products = [] } = useQuery({
    queryKey: ['recommended-products', currentProductId, categoryId],
    queryFn: async () => {
      // Smart recommendation logic
      if (categoryId) {
        const categoryProducts = await base44.entities.Product.filter({ 
          category_id: categoryId, 
          is_active: true 
        }, '-sold_count', limit + 5);
        return categoryProducts.filter(p => p.id !== currentProductId).slice(0, limit);
      }
      // Fallback to popular products
      return base44.entities.Product.filter({ is_active: true }, '-sold_count', limit);
    },
  });

  if (products.length === 0) return null;

  return (
    <AnimatedSection className="py-12">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">{title}</h2>
      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6" staggerDelay={0.05}>
        {products.map(product => (
          <StaggerItem key={product.id}>
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}