'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { 
  Plane, Search, Calendar, Users, MapPin, ArrowRight, 
  Clock, Star, Shield, Globe, Zap, TrendingDown,
  ChevronDown, Heart, Filter, SlidersHorizontal, X, Menu, 
  Home as HomeIcon, Compass, Bell, User, ArrowLeft, Plus, Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { toast, Toaster } from 'sonner';
import { cn } from '@/lib/utils';
import FlightSearchForm from '@/components/FlightSearchForm';
import FlightResults from '@/components/FlightResults';
import HeroSection from '@/components/HeroSection';
import PopularDestinations from '@/components/PopularDestinations';
import FeaturesSection from '@/components/FeaturesSection';
import DealsSection from '@/components/DealsSection';
import PriceCalendar from '@/components/PriceCalendar';
import ExploreSection from '@/components/ExploreSection';
import RecentSearches from '@/components/RecentSearches';
import EnhancedFlightCard from '@/components/EnhancedFlightCard';

export interface FlightSearchData {
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  classType: string;
  tripType: 'roundtrip' | 'oneway' | 'multicity';
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: {
    code: string;
    name: string;
    logoUrl?: string;
    rating: number;
  };
  departureAirport: {
    code: string;
    name: string;
    city: string;
  };
  arrivalAirport: {
    code: string;
    name: string;
    city: string;
  };
  departureTime: string;
  arrivalTime: string;
  duration: number;
  price: number;
  averagePrice: number;
  currency: string;
  availableSeats: number;
  totalSeats: number;
  classType: string;
  aircraftType: string;
  stops: number;
  stopLocations?: string[];
  amenities: {
    wifi: boolean;
    meals: boolean;
    entertainment: boolean;
    powerOutlets: boolean;
  };
  priceHistory?: number[];
  carbonOffset?: boolean;
}

interface RecentSearch {
  id: string;
  from: string;
  to: string;
  fromCity: string;
  toCity: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  classType: string;
  lowestPrice?: number;
  searchedAt: Date;
}

export default function Home() {
  const [searchData, setSearchData] = useState<FlightSearchData | null>(null);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeTab, setActiveTab] = useState('flights');
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [showMobileNav, setShowMobileNav] = useState(false);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load recent searches');
      }
    }
  }, []);

  // Save recent searches to localStorage
  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  const handleSearch = async (data: FlightSearchData) => {
    setSearchData(data);
    setIsSearching(true);
    setHasSearched(true);

    try {
      const params = new URLSearchParams({
        from: data.from,
        to: data.to,
        departureDate: data.departureDate,
        passengers: data.passengers.toString(),
        classType: data.classType,
      });

      const response = await fetch(`/api/flights/search?${params}`);
      const result = await response.json();

      if (result.success) {
        // Transform flights to include additional data for enhanced cards
        const enhancedFlights = result.flights.map((f: Flight) => ({
          ...f,
          averagePrice: Math.round(f.price * (1 + Math.random() * 0.3)),
          stops: Math.random() > 0.6 ? 0 : Math.random() > 0.5 ? 1 : 2,
          stopLocations: Math.random() > 0.5 ? ['LHR', 'DXB'] : ['SIN'],
          priceHistory: Array.from({ length: 7 }, () => 
            f.price * (0.9 + Math.random() * 0.2)
          ),
          carbonOffset: Math.random() > 0.7,
        }));
        
        setFlights(enhancedFlights);
        
        // Add to recent searches
        if (result.flights.length > 0) {
          const newSearch: RecentSearch = {
            id: Date.now().toString(),
            from: data.from,
            to: data.to,
            fromCity: result.flights[0]?.departureAirport?.city || data.from,
            toCity: result.flights[0]?.arrivalAirport?.city || data.to,
            departureDate: data.departureDate,
            returnDate: data.returnDate,
            passengers: data.passengers,
            classType: data.classType,
            lowestPrice: Math.min(...result.flights.map((f: Flight) => f.price)),
            searchedAt: new Date(),
          };
          
          setRecentSearches(prev => {
            const filtered = prev.filter(s => 
              !(s.from === data.from && s.to === data.to && s.departureDate === data.departureDate)
            );
            return [newSearch, ...filtered].slice(0, 5);
          });
        }
        
        if (result.flights.length === 0) {
          toast.info('No flights found for your search criteria');
        }
      } else {
        toast.error('Failed to search flights');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('An error occurred while searching');
    } finally {
      setIsSearching(false);
    }
  };

  const handleBackToSearch = () => {
    setHasSearched(false);
    setFlights([]);
    setSearchData(null);
  };

  const handleRecentSearch = (search: RecentSearch) => {
    handleSearch({
      from: search.from,
      to: search.to,
      departureDate: search.departureDate,
      returnDate: search.returnDate,
      passengers: search.passengers,
      classType: search.classType,
      tripType: search.returnDate ? 'roundtrip' : 'oneway',
    });
  };

  const removeRecentSearch = (id: string) => {
    setRecentSearches(prev => prev.filter(s => s.id !== id));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Gradient Orbs */}
          <motion.div
            className="absolute w-[800px] h-[800px] rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
              top: '-20%',
              left: '-10%',
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, transparent 70%)',
              bottom: '-10%',
              right: '-5%',
            }}
            animate={{
              x: [0, -80, 0],
              y: [0, -60, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      {/* Toaster */}
      <Toaster position="top-right" theme="dark" />

      {/* Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!hasSearched ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <HeroSection />
              
              {/* Tab Navigation */}
              <div className="max-w-5xl mx-auto px-4 -mt-4 relative z-30">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="bg-slate-800/50 border border-white/5 p-1">
                    <TabsTrigger 
                      value="flights" 
                      className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400"
                    >
                      <Plane className="w-4 h-4 mr-2" />
                      Flights
                    </TabsTrigger>
                    <TabsTrigger 
                      value="explore"
                      className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
                    >
                      <Compass className="w-4 h-4 mr-2" />
                      Explore
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="flights" className="mt-6">
                    <FlightSearchForm onSearch={handleSearch} isLoading={isSearching} />
                    
                    {/* Recent Searches */}
                    <div className="max-w-5xl mx-auto px-4 mt-6">
                      <RecentSearches
                        searches={recentSearches}
                        onSelect={handleRecentSearch}
                        onClear={clearRecentSearches}
                        onRemove={removeRecentSearch}
                      />
                    </div>
                    
                    <PopularDestinations />
                    <DealsSection />
                    <FeaturesSection />
                  </TabsContent>

                  <TabsContent value="explore" className="mt-6">
                    <ExploreSection 
                      origin="New York"
                      onSelectDestination={(dest) => {
                        handleSearch({
                          from: 'JFK',
                          to: dest.code,
                          departureDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                          passengers: 1,
                          classType: 'economy',
                          tripType: 'oneway',
                        });
                      }}
                    />
                  </TabsContent>
                </Tabs>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <FlightResults 
                flights={flights} 
                searchData={searchData!} 
                isLoading={isSearching}
                onBack={handleBackToSearch}
                onNewSearch={handleSearch}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="relative mt-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-white font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Connect</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <Plane className="w-6 h-6 text-emerald-400" />
                <span className="text-white font-bold text-xl">SkyVoyage</span>
              </div>
              <p className="text-slate-500 text-sm">
                © 2025 SkyVoyage. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-white/5 md:hidden z-50">
        <div className="flex items-center justify-around py-3">
          <button
            onClick={() => { setHasSearched(false); setActiveTab('flights'); }}
            className="flex flex-col items-center gap-1 text-emerald-400"
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('explore')}
            className={cn(
              "flex flex-col items-center gap-1",
              activeTab === 'explore' ? "text-cyan-400" : "text-slate-400"
            )}
          >
            <Compass className="w-5 h-5" />
            <span className="text-xs">Explore</span>
          </button>
          <button
            onClick={() => toast.info('Price Alerts coming soon!')}
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <Bell className="w-5 h-5" />
            <span className="text-xs">Alerts</span>
          </button>
          <button
            onClick={() => toast.info('Profile coming soon!')}
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </main>
  );
}
