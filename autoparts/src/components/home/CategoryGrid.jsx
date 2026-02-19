import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { ArrowRight, Cog, Disc, Car, Armchair, Lightbulb, Cpu } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';

const iconMap = {
  'Cog': Cog,
  'Disc': Disc,
  'Car': Car,
  'Armchair': Armchair,
  'Lightbulb': Lightbulb,
  'Cpu': Cpu,
};

export default function CategoryGrid({ categories = [] }) {
  const displayCategories = categories.slice(0, 6);

  const categoryImages = {
    'engine-parts': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600',
    'brakes-suspension': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    'exterior-accessories': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600',
    'interior-accessories': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600',
    'lighting': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600',
    'electronics': 'https://images.unsplash.com/photo-1558618047-f4b511ec96f0?w=600',
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-4">
            Browse Categories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Find Parts for Your Vehicle
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our wide range of automotive categories. Quality parts for every make and model.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-6" staggerDelay={0.1}>
          {displayCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Car;
            return (
              <StaggerItem key={category.id}>
                <Link to={`${createPageUrl('Categories')}?slug=${category.slug}`}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 aspect-[4/3]"
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={categoryImages[category.slug] || category.image}
                        alt={category.name_en}
                        className="w-full h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full p-6 flex flex-col justify-end">
                      <motion.div
                        className="w-14 h-14 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform"
                      >
                        <IconComponent className="w-7 h-7 text-blue-600" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {category.name_en}
                      </h3>
                      <p className="text-slate-300 text-sm mb-3">
                        {category.product_count || 0} Products
                      </p>
                      <div className="flex items-center text-amber-400 font-medium text-sm group-hover:gap-3 transition-all">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link to={createPageUrl('Categories')}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 font-semibold transition-colors"
            >
              View All Categories
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}