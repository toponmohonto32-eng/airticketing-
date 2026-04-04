'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MapPin, Plane, ArrowRight, TrendingDown, Star, Clock, Globe, Search, X, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface Destination {
  code: string;
  city: string;
  country: string;
  price: number;
  originalPrice: number;
  discount: number;
  currency: string;
  imageUrl: string;
  coordinates: { lat: number; lng: number };
  flightTime: string;
  stops: number;
  trend: 'up' | 'down' | 'stable';
  rating: number;
}

interface ExploreSectionProps {
  origin?: string;
  onSelectDestination: (destination: Destination) => void;
}

const destinations: Destination[] = [
  {
    code: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    price: 299,
    originalPrice: 449,
    discount: 33,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80',
    coordinates: { lat: 51.5074, lng: -0.1278 },
    flightTime: '7h 30m',
    stops: 0,
    trend: 'down',
    rating: 4.8,
  },
  {
    code: 'CDG',
    city: 'Paris',
    country: 'France',
    price: 249,
    originalPrice: 399,
    discount: 38,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    flightTime: '8h 15m',
    stops: 0,
    trend: 'down',
    rating: 4.9,
  },
  {
    code: 'NRT',
    city: 'Tokyo',
    country: 'Japan',
    price: 549,
    originalPrice: 899,
    discount: 39,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    flightTime: '14h',
    stops: 0,
    trend: 'down',
    rating: 4.7,
  },
  {
    code: 'DXB',
    city: 'Dubai',
    country: 'UAE',
    price: 399,
    originalPrice: 599,
    discount: 33,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    flightTime: '12h 30m',
    stops: 0,
    trend: 'stable',
    rating: 4.6,
  },
  {
    code: 'SIN',
    city: 'Singapore',
    country: 'Singapore',
    price: 449,
    originalPrice: 699,
    discount: 36,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&q=80',
    coordinates: { lat: 1.3521, lng: 103.8198 },
    flightTime: '19h',
    stops: 1,
    trend: 'down',
    rating: 4.8,
  },
  {
    code: 'SYD',
    city: 'Sydney',
    country: 'Australia',
    price: 699,
    originalPrice: 999,
    discount: 30,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=80',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    flightTime: '21h',
    stops: 1,
    trend: 'up',
    rating: 4.7,
  },
  {
    code: 'BKK',
    city: 'Bangkok',
    country: 'Thailand',
    price: 399,
    originalPrice: 599,
    discount: 33,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=80',
    coordinates: { lat: 13.7563, lng: 100.5018 },
    flightTime: '17h',
    stops: 1,
    trend: 'down',
    rating: 4.5,
  },
  {
    code: 'ICN',
    city: 'Seoul',
    country: 'South Korea',
    price: 499,
    originalPrice: 749,
    discount: 33,
    currency: 'USD',
    imageUrl: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400&q=80',
    coordinates: { lat: 37.5665, lng: 126.9780 },
    flightTime: '14h 30m',
    stops: 0,
    trend: 'stable',
    rating: 4.6,
  },
];

const regions = [
  { id: 'all', name: 'Anywhere', icon: Globe },
  { id: 'europe', name: 'Europe', icon: '🇪🇺' },
  { id: 'asia', name: 'Asia', icon: '🌏' },
  { id: 'americas', name: 'Americas', icon: '🌎' },
  { id: 'oceania', name: 'Oceania', icon: '🏝️' },
];

export default function ExploreSection({ origin = 'New York', onSelectDestination }: ExploreSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'duration'>('price');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredDestination, setHoveredDestination] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredDestinations = destinations
    .filter(dest => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return dest.city.toLowerCase().includes(query) || 
               dest.country.toLowerCase().includes(query);
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'duration') return parseInt(a.flightTime) - parseInt(b.flightTime);
      return 0;
    });

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4"
          >
            <Globe className="w-4 h-4" />
            Explore the World
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Find Your Next{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Adventure
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover amazing destinations from {origin}. Prices updated in real-time.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <Card className="bg-slate-900/50 border-white/5">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search destinations..."
                    className="pl-10 bg-slate-800/50 border-white/10 text-white placeholder-slate-500"
                  />
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 text-slate-500"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  )}
                </div>

                {/* Region Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                  {regions.map(region => {
                    const IconComponent = region.icon;
                    return (
                      <Button
                        key={region.id}
                        variant={selectedRegion === region.id ? 'default' : 'outline'}
                        onClick={() => setSelectedRegion(region.id)}
                        className={cn(
                          "whitespace-nowrap",
                          selectedRegion === region.id
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                            : "border-white/10 text-slate-400 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {typeof IconComponent === 'string' ? (
                          <span className="mr-1">{IconComponent}</span>
                        ) : (
                          <IconComponent className="w-4 h-4 mr-1" />
                        )}
                        {region.name}
                      </Button>
                    );
                  })}
                </div>

                {/* Sort */}
                <div className="flex gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="bg-slate-800/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  >
                    <option value="price">Sort by Price</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="duration">Sort by Duration</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((dest, index) => (
              <motion.div
                key={dest.code}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredDestination(dest.code)}
                onMouseLeave={() => setHoveredDestination(null)}
                className="group cursor-pointer"
                onClick={() => onSelectDestination(dest)}
              >
                <Card className="relative overflow-hidden bg-slate-900/50 border-white/5 hover:border-cyan-500/30 transition-all duration-300 h-full">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <motion.img
                      src={dest.imageUrl}
                      alt={dest.city}
                      className="w-full h-full object-cover"
                      animate={{
                        scale: hoveredDestination === dest.code ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                    
                    {/* Discount Badge */}
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-3 left-3"
                    >
                      <Badge className="bg-red-500/90 text-white font-bold">
                        -{dest.discount}%
                      </Badge>
                    </motion.div>

                    {/* Trend Badge */}
                    <div className="absolute top-3 right-3">
                      {dest.trend === 'down' && (
                        <Badge className="bg-emerald-500/90 text-white">
                          <TrendingDown className="w-3 h-3 mr-1" />
                          Dropping
                        </Badge>
                      )}
                      {dest.trend === 'up' && (
                        <Badge className="bg-red-500/90 text-white">
                          Rising
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    {/* City & Country */}
                    <div className="mb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        {dest.city}
                      </h3>
                      <p className="text-slate-500 text-sm">{dest.country}</p>
                    </div>

                    {/* Flight Info */}
                    <div className="flex items-center gap-3 mb-3 text-sm">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3" />
                        {dest.flightTime}
                      </div>
                      <div className="flex items-center gap-1">
                        {dest.stops === 0 ? (
                          <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 text-xs">
                            Direct
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-amber-400 border-amber-500/30 text-xs">
                            {dest.stops} stop{dest.stops > 1 ? 's' : ''}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-3 h-3 fill-yellow-400" />
                        {dest.rating}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-slate-500 text-xs line-through">${dest.originalPrice}</p>
                        <p className="text-2xl font-bold text-white">${dest.price}</p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
                        >
                          View
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredDestinations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Globe className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-white text-xl font-medium mb-2">No destinations found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
