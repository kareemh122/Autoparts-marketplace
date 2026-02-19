import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { 
  ShoppingCart, 
  Heart, 
  Search, 
  Menu, 
  X, 
  User,
  ChevronDown,
  Car,
  Phone,
  Globe,
  BookOpen,
  Wrench
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NotificationBell from '@/components/NotificationBell';

export default function Header({ cartCount = 0, wishlistCount = 0 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'Engine Parts', slug: 'engine-parts' },
    { name: 'Brakes & Suspension', slug: 'brakes-suspension' },
    { name: 'Exterior', slug: 'exterior-accessories' },
    { name: 'Interior', slug: 'interior-accessories' },
    { name: 'Lighting', slug: 'lighting' },
    { name: 'Electronics', slug: 'electronics' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">+20 123 456 7890</span>
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline">Free shipping on orders over EGP 1,000</span>
          </div>
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 hover:text-amber-400 transition-colors">
                <Globe className="w-3 h-3" />
                <span>EN</span>
                <ChevronDown className="w-3 h-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>العربية</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center"
              >
                <Car className="w-6 h-6 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 bg-clip-text text-transparent">
                  AutoParts
                </h1>
                <p className="text-xs text-slate-500 -mt-1">Premium Quality</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link 
                to={createPageUrl('Home')}
                className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
                  Categories
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat.slug} asChild>
                      <Link to={`${createPageUrl('Categories')}?slug=${cat.slug}`}>
                        {cat.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuItem asChild>
                    <Link to={createPageUrl('Categories')} className="text-blue-600 font-medium">
                      View All Categories →
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link 
                to={createPageUrl('Products')}
                className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition-colors"
              >
                Products
              </Link>
              <Link 
                to={createPageUrl('Deals')}
                className="px-4 py-2 text-amber-600 hover:text-amber-700 font-medium transition-colors"
              >
                Deals 🔥
              </Link>
              <Link 
                to={createPageUrl('Blog')}
                className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-4 h-4" />
                Blog
              </Link>
              <Link 
                to={createPageUrl('Maintenance')}
                className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition-colors flex items-center gap-1"
              >
                <Wrench className="w-4 h-4" />
                Maintenance
              </Link>
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Input
                  type="text"
                  placeholder="Search for parts, accessories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 h-11 rounded-full border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                {searchQuery && (
                  <Link
                    to={`${createPageUrl('Products')}?search=${searchQuery}`}
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                  >
                    <Button size="sm" className="rounded-full h-7 px-4 bg-blue-600 hover:bg-blue-700">
                      Search
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Mobile Search Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* Notifications */}
              <NotificationBell />

              {/* Wishlist */}
              <Link to={createPageUrl('Wishlist')}>
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="w-5 h-5" />
                  {wishlistCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-xs">
                      {wishlistCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* Cart */}
              <Link to={createPageUrl('Cart')}>
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-blue-600 text-xs">
                      {cartCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link to={createPageUrl('Account')}>My Account</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to={createPageUrl('Orders')}>My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                      <Link to={createPageUrl('Wishlist')}>Wishlist</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl('MyReviews')}>My Reviews</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                  </DropdownMenu>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t overflow-hidden"
            >
              <div className="p-4">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="flex justify-between items-center p-4 border-b">
                <span className="font-bold text-lg">Menu</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <nav className="p-4 space-y-2">
                <Link 
                  to={createPageUrl('Home')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to={createPageUrl('Categories')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  All Categories
                </Link>
                <Link 
                  to={createPageUrl('Products')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Products
                </Link>
                <Link 
                  to={createPageUrl('Deals')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100 font-medium text-amber-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Deals 🔥
                </Link>
                <div className="border-t my-4" />
                <Link 
                  to={createPageUrl('Account')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  My Account
                </Link>
                <Link 
                  to={createPageUrl('Orders')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  My Orders
                </Link>
                <Link 
                  to={createPageUrl('Blog')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Blog
                </Link>
                <Link 
                  to={createPageUrl('Maintenance')}
                  className="block px-4 py-3 rounded-lg hover:bg-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Maintenance
                </Link>
                </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}