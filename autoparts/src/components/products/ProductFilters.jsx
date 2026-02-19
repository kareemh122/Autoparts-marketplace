import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function ProductFilters({ 
  categories = [], 
  onFilterChange,
  activeFilters = {},
  maxPrice = 20000
}) {
  const [priceRange, setPriceRange] = useState([0, maxPrice]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const handlePriceChange = (value) => {
    setPriceRange(value);
    onFilterChange?.({ ...activeFilters, priceMin: value[0], priceMax: value[1] });
  };

  const handleCategoryChange = (categoryId, checked) => {
    const updated = checked 
      ? [...selectedCategories, categoryId]
      : selectedCategories.filter(id => id !== categoryId);
    setSelectedCategories(updated);
    onFilterChange?.({ ...activeFilters, categories: updated });
  };

  const clearFilters = () => {
    setPriceRange([0, maxPrice]);
    setSelectedCategories([]);
    onFilterChange?.({});
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-slate-800 mb-4">Price Range</h4>
        <Slider
          value={priceRange}
          max={maxPrice}
          step={100}
          onValueChange={handlePriceChange}
          className="mb-4"
        />
        <div className="flex justify-between text-sm text-slate-600">
          <span>EGP {priceRange[0].toLocaleString()}</span>
          <span>EGP {priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-slate-800 mb-4">Categories</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => handleCategoryChange(category.id, checked)}
              />
              <span className="text-slate-600 group-hover:text-slate-900 transition-colors">
                {category.name_en}
              </span>
              <span className="text-xs text-slate-400 ml-auto">
                ({category.product_count || 0})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="font-semibold text-slate-800 mb-4">Availability</h4>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={activeFilters.inStock}
              onCheckedChange={(checked) => onFilterChange?.({ ...activeFilters, inStock: checked })}
            />
            <span className="text-slate-600">In Stock</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={activeFilters.onSale}
              onCheckedChange={(checked) => onFilterChange?.({ ...activeFilters, onSale: checked })}
            />
            <span className="text-slate-600">On Sale</span>
          </label>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-semibold text-slate-800 mb-4">Rating</h4>
        <div className="space-y-3">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                checked={activeFilters.minRating === rating}
                onCheckedChange={(checked) => onFilterChange?.({ ...activeFilters, minRating: checked ? rating : null })}
              />
              <span className="text-slate-600">{rating}+ Stars</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {(selectedCategories.length > 0 || priceRange[0] > 0 || priceRange[1] < maxPrice) && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block sticky top-24 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Filters</h3>
          <SlidersHorizontal className="w-5 h-5 text-slate-400" />
        </div>
        <FilterContent />
      </div>

      {/* Mobile Filter Button & Sheet */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {selectedCategories.length > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs">
                  {selectedCategories.length}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full sm:max-w-md overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}