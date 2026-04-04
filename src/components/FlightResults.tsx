'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { 
  Plane, Clock, ArrowRight, Star, Wifi, Coffee, Monitor, 
  Battery, ChevronDown, ChevronUp, Filter, SlidersHorizontal,
  ArrowLeft, RotateCcw, Check, Heart, Share2, Loader2, Calendar,
  TrendingDown, TrendingUp, LayoutGrid, List, Map
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { Flight, FlightSearchData } from '@/app/page';
import { format } from 'date-fns';
import EnhancedFlightCard from './EnhancedFlightCard';
import PriceCalendar from './PriceCalendar';

interface FlightResultsProps {
  flights: Flight[];
  searchData: FlightSearchData;
  isLoading: boolean;
  onBack: () => void;
  onNewSearch: (data: FlightSearchData) => void;
}

export default function FlightResults({ 
  flights, 
  searchData, 
  isLoading, 
  onBack,
  onNewSearch 
}: FlightResultsProps) {
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'departure'>('price');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(searchData.departureDate));
  const [stopsFilter, setStopsFilter] = useState<'all' | '0' | '1' | '2+'>('all');

  // Calculate min and max prices
  const { minPrice, maxPrice, airlines } = useMemo(() => {
    const prices = flights.map(f => f.price);
    const airlineSet = new Set(flights.map(f => f.airline.name));
    return {
      minPrice: Math.floor(Math.min(...prices, 0)),
      maxPrice: Math.ceil(Math.max(...prices, 2000)),
      airlines: Array.from(airlineSet),
    };
  }, [flights]);

  // Filter and sort flights
  const filteredFlights = useMemo(() => {
    let result = [...flights];

    // Price filter
    result = result.filter(f => f.price >= priceRange[0] && f.price <= priceRange[1]);

    // Airline filter
    if (selectedAirlines.length > 0) {
      result = result.filter(f => selectedAirlines.includes(f.airline.name));
    }

    // Stops filter
    if (stopsFilter !== 'all') {
      if (stopsFilter === '0') result = result.filter(f => f.stops === 0);
      else if (stopsFilter === '1') result = result.filter(f => f.stops === 1);
      else if (stopsFilter === '2+') result = result.filter(f => f.stops >= 2);
    }

    // Sort
    switch (sortBy) {
      case 'price':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'duration':
        result.sort((a, b) => a.duration - b.duration);
        break;
      case 'departure':
        result.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime());
        break;
    }

    return result;
  }, [flights, priceRange, selectedAirlines, sortBy, stopsFilter]);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatTime = (dateString: string) => {
    return format(new Date(dateString), 'HH:mm');
  };

  const toggleAirline = (airline: string) => {
    setSelectedAirlines(prev =>
      prev.includes(airline)
        ? prev.filter(a => a !== airline)
        : [...prev, airline]
    );
  };

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    onNewSearch({
      ...searchData,
      departureDate: format(date, 'yyyy-MM-dd'),
    });
    setShowCalendar(false);
  };

  return (
    <div className="min-h-screen pt-6 pb-24 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-slate-400 hover:text-white hover:bg-white/5"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="hidden md:inline">Back</span>
              </Button>
              <div className="hidden md:flex items-center gap-2 text-white">
                <Plane className="w-4 h-4 text-emerald-400 transform rotate-45" />
                <span className="font-medium">{searchData.from}</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span className="font-medium">{searchData.to}</span>
                <span className="text-slate-500 mx-2">•</span>
                <span className="text-slate-400">{searchData.passengers} passenger{searchData.passengers > 1 ? 's' : ''}</span>
                <span className="text-slate-500 mx-2">•</span>
                <span className="text-slate-400 capitalize">{searchData.classType}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCalendar(!showCalendar)}
                className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
              >
                <Calendar className="w-4 h-4 mr-2" />
                {format(selectedDate, 'MMM d')}
              </Button>
              <Button
                variant="outline"
                onClick={() => onNewSearch(searchData)}
                className="border-white/10 text-slate-300 hover:bg-white/5 hidden md:flex"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Modify
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Price Calendar Modal */}
      <AnimatePresence>
        {showCalendar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCalendar(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <PriceCalendar
                from={searchData.from}
                to={searchData.to}
                selectedDate={selectedDate}
                onSelectDate={handleDateChange}
                onClose={() => setShowCalendar(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block w-64 flex-shrink-0"
          >
            <Card className="bg-slate-900/50 border-white/5 sticky top-24">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setPriceRange([minPrice, maxPrice]);
                      setSelectedAirlines([]);
                      setStopsFilter('all');
                    }}
                    className="text-slate-400 hover:text-white h-auto py-1 px-2"
                  >
                    Reset
                  </Button>
                </div>

                {/* Stops Filter */}
                <div className="mb-6">
                  <h4 className="text-slate-400 text-sm mb-3">Stops</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'all', label: 'Any' },
                      { id: '0', label: 'Direct' },
                      { id: '1', label: '1 Stop' },
                      { id: '2+', label: '2+ Stops' },
                    ].map((option) => (
                      <Button
                        key={option.id}
                        variant={stopsFilter === option.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setStopsFilter(option.id as typeof stopsFilter)}
                        className={cn(
                          "text-xs",
                          stopsFilter === option.id
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                            : "border-white/10 text-slate-400"
                        )}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <Separator className="bg-white/5 my-4" />

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-slate-400 text-sm mb-3">Price Range</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={minPrice}
                    max={maxPrice}
                    step={50}
                    className="my-4"
                  />
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                <Separator className="bg-white/5 my-4" />

                {/* Airlines */}
                <div>
                  <h4 className="text-slate-400 text-sm mb-3">Airlines</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {airlines.map((airline) => (
                      <label
                        key={airline}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <div
                          className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center transition-all",
                            selectedAirlines.includes(airline)
                              ? "bg-emerald-500 border-emerald-500"
                              : "border-white/20 group-hover:border-emerald-500/50"
                          )}
                          onClick={() => toggleAirline(airline)}
                        >
                          {selectedAirlines.includes(airline) && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <span className="text-slate-300 text-sm">{airline}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort Options & View Toggle */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">
                  {filteredFlights.length} flights found
                </span>
                {filteredFlights.length > 0 && (
                  <Badge className="bg-emerald-500/20 text-emerald-400">
                    From ${Math.min(...filteredFlights.map(f => f.price))}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                {/* Sort */}
                <div className="hidden md:flex items-center gap-1">
                  <span className="text-slate-400 text-sm mr-1">Sort:</span>
                  {[
                    { id: 'price', label: 'Price' },
                    { id: 'duration', label: 'Duration' },
                    { id: 'departure', label: 'Departure' },
                  ].map((option) => (
                    <Button
                      key={option.id}
                      variant="ghost"
                      size="sm"
                      onClick={() => setSortBy(option.id as typeof sortBy)}
                      className={cn(
                        "text-sm",
                        sortBy === option.id
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "text-slate-400 hover:text-white"
                      )}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
                
                {/* View Mode */}
                <div className="flex border border-white/10 rounded-lg overflow-hidden">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={cn(
                      "rounded-none",
                      viewMode === 'list' ? "bg-white/10 text-white" : "text-slate-400"
                    )}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      "rounded-none",
                      viewMode === 'grid' ? "bg-white/10 text-white" : "text-slate-400"
                    )}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Mobile Filters Button */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                className="w-full border-white/10 text-slate-300"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {(selectedAirlines.length > 0 || stopsFilter !== 'all') && (
                  <Badge className="ml-2 bg-emerald-500/20 text-emerald-400">
                    Active
                  </Badge>
                )}
              </Button>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Plane className="w-12 h-12 text-emerald-400" />
                </motion.div>
                <p className="text-slate-400 mt-4">Searching for the best flights...</p>
              </div>
            )}

            {/* Flight Cards */}
            <AnimatePresence mode="popLayout">
              {!isLoading && filteredFlights.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <Plane className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-white text-xl font-medium mb-2">No flights found</h3>
                  <p className="text-slate-400">Try adjusting your search criteria</p>
                </motion.div>
              )}

              {!isLoading && (
                <div className={cn(
                  "space-y-4",
                  viewMode === 'grid' && "grid grid-cols-1 md:grid-cols-2 gap-4 space-y-0"
                )}>
                  {filteredFlights.map((flight, index) => (
                    <EnhancedFlightCard
                      key={flight.id}
                      flight={flight}
                      index={index}
                      onSelect={() => toast.info('Booking flow coming soon!')}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Load More */}
            {!isLoading && filteredFlights.length > 0 && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  className="border-white/10 text-slate-300 hover:bg-white/5"
                >
                  Load More Flights
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { toast } from 'sonner';
