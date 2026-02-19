import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { 
  Car, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter,
  CreditCard,
  Truck,
  ShieldCheck,
  HeadphonesIcon
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

export default function Footer() {
  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over EGP 1,000' },
    { icon: ShieldCheck, title: 'Quality Guarantee', desc: '100% authentic products' },
    { icon: CreditCard, title: 'Secure Payment', desc: 'Visa, Cash on delivery' },
    { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Always here to help' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Features Bar */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <AnimatedSection delay={0}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">AutoParts</h3>
                <p className="text-xs text-slate-400">Premium Quality</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6">
              Egypt's leading automotive accessories marketplace. Premium quality parts for all vehicle types.
            </p>
            <div className="flex gap-4">
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection delay={0.1}>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', page: 'About' },
                { name: 'Contact Us', page: 'Contact' },
                { name: 'FAQs', page: 'FAQ' },
                { name: 'Shipping Info', page: 'Shipping' },
                { name: 'Return Policy', page: 'Returns' },
              ].map((link) => (
                <li key={link.page}>
                  <Link 
                    to={createPageUrl(link.page)}
                    className="text-slate-400 hover:text-white hover:pl-2 transition-all"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Categories */}
          <AnimatedSection delay={0.2}>
            <h4 className="text-lg font-semibold mb-6">Categories</h4>
            <ul className="space-y-3">
              {[
                'Engine Parts',
                'Brakes & Suspension',
                'Exterior Accessories',
                'Interior Accessories',
                'Lighting',
                'Electronics',
              ].map((cat) => (
                <li key={cat}>
                  <Link 
                    to={createPageUrl('Categories')}
                    className="text-slate-400 hover:text-white hover:pl-2 transition-all"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Newsletter */}
          <AnimatedSection delay={0.3}>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4">
              Subscribe to get special offers, free giveaways, and new arrivals.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Your email" 
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 px-6">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-4 h-4" />
                <span>+20 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="w-4 h-4" />
                <span>support@autoparts.eg</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2024 AutoParts Marketplace. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 opacity-60" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="Mastercard" className="h-6 opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}