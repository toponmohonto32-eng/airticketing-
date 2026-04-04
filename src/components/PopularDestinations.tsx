'use client';

import { motion } from 'framer-motion';
import { MapPin, Plane, ArrowRight, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const destinations = [
  {
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    price: 299,
    currency: 'USD',
    flag: '🇫🇷',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Champs-Élysées'],
    trend: 12,
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    price: 549,
    currency: 'USD',
    flag: '🇯🇵',
    highlights: ['Shibuya', 'Mt. Fuji', 'Tokyo Tower'],
    trend: 8,
  },
  {
    city: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    price: 449,
    currency: 'USD',
    flag: '🇦🇪',
    highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Desert Safari'],
    trend: 15,
  },
  {
    city: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80',
    price: 399,
    currency: 'USD',
    flag: '🇸🇬',
    highlights: ['Marina Bay', 'Gardens by the Bay', 'Sentosa'],
    trend: 10,
  },
  {
    city: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    price: 199,
    currency: 'USD',
    flag: '🇺🇸',
    highlights: ['Times Square', 'Central Park', 'Statue of Liberty'],
    trend: 5,
  },
  {
    city: 'Sydney',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80',
    price: 699,
    currency: 'USD',
    flag: '🇦🇺',
    highlights: ['Opera House', 'Harbour Bridge', 'Bondi Beach'],
    trend: 7,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function PopularDestinations() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4"
          >
            <TrendingUp className="w-4 h-4" />
            Trending Destinations
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Popular{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Destinations
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover the world's most sought-after destinations with exclusive deals
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.city}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Card className="relative overflow-hidden bg-slate-900/50 border-white/5 hover:border-purple-500/30 transition-all duration-500 cursor-pointer">
                <CardContent className="p-0">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={dest.image}
                      alt={dest.city}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                    
                    {/* Flag & Trend */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="text-2xl">{dest.flag}</span>
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +{dest.trend}%
                      </Badge>
                    </div>

                    {/* Quick View Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-white font-medium flex items-center gap-2 border border-white/20"
                      >
                        <Plane className="w-4 h-4" />
                        Explore Flights
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-purple-400" />
                          {dest.city}
                        </h3>
                        <p className="text-slate-500 text-sm">{dest.country}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">${dest.price}</p>
                        <p className="text-slate-500 text-xs">from</p>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-1.5">
                      {dest.highlights.slice(0, 2).map((highlight) => (
                        <Badge
                          key={highlight}
                          variant="secondary"
                          className="bg-slate-800/50 text-slate-400 text-xs border-0"
                        >
                          {highlight}
                        </Badge>
                      ))}
                      {dest.highlights.length > 2 && (
                        <Badge
                          variant="secondary"
                          className="bg-slate-800/50 text-slate-400 text-xs border-0"
                        >
                          +{dest.highlights.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-800/50 border border-white/10 text-white font-medium hover:bg-slate-700/50 hover:border-purple-500/30 transition-all duration-300"
          >
            View All Destinations
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
