'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  Plane, Search, Calendar, Users, MapPin, ArrowRightLeft, 
  ArrowRight, ChevronDown, X, Plus, Minus, Loader2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Popover, PopoverContent, PopoverTrigger 
} from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { FlightSearchData } from '@/app/page';

interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

interface FlightSearchFormProps {
  onSearch: (data: FlightSearchData) => void;
  isLoading: boolean;
}

export default function FlightSearchForm({ onSearch, isLoading }: FlightSearchFormProps) {
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [passengers, setPassengers] = useState(1);
  const [classType, setClassType] = useState('economy');
  const [airports, setAirports] = useState<Airport[]>([]);
  const [fromSuggestions, setFromSuggestions] = useState<Airport[]>([]);
  const [toSuggestions, setToSuggestions] = useState<Airport[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [activeField, setActiveField] = useState<'from' | 'to' | null>(null);

  // Fetch airports on mount
  useEffect(() => {
    const fetchAirports = async () => {
      try {
        const response = await fetch('/api/airports');
        const data = await response.json();
        if (data.success) {
          setAirports(data.airports);
        }
      } catch (error) {
        console.error('Failed to fetch airports:', error);
      }
    };
    fetchAirports();
  }, []);

  // Filter suggestions
  const filterAirports = (query: string): Airport[] => {
    if (!query) return airports.slice(0, 5);
    const lowerQuery = query.toLowerCase();
    return airports.filter(
      airport =>
        airport.code.toLowerCase().includes(lowerQuery) ||
        airport.city.toLowerCase().includes(lowerQuery) ||
        airport.name.toLowerCase().includes(lowerQuery) ||
        airport.country.toLowerCase().includes(lowerQuery)
    ).slice(0, 6);
  };

  const handleFromChange = (value: string) => {
    setFrom(value);
    setFromSuggestions(filterAirports(value));
    setShowFromSuggestions(true);
  };

  const handleToChange = (value: string) => {
    setTo(value);
    setToSuggestions(filterAirports(value));
    setShowToSuggestions(true);
  };

  const selectAirport = (airport: Airport, field: 'from' | 'to') => {
    if (field === 'from') {
      setFrom(`${airport.city} (${airport.code})`);
      setShowFromSuggestions(false);
    } else {
      setTo(`${airport.city} (${airport.code})`);
      setShowToSuggestions(false);
    }
  };

  const swapLocations = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = () => {
    if (!from || !to || !departureDate) {
      return;
    }

    const fromCode = from.match(/\(([A-Z]{3})\)/)?.[1] || from;
    const toCode = to.match(/\(([A-Z]{3})\)/)?.[1] || to;

    onSearch({
      from: fromCode,
      to: toCode,
      departureDate: format(departureDate, 'yyyy-MM-dd'),
      returnDate: returnDate ? format(returnDate, 'yyyy-MM-dd') : undefined,
      passengers,
      classType,
      tripType,
    });
  };

  const isSearchDisabled = !from || !to || !departureDate || isLoading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="relative z-20 max-w-5xl mx-auto px-4 -mt-8"
    >
      <Card className="bg-slate-900/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-emerald-500/5 overflow-visible">
        <CardContent className="p-0">
          {/* Trip Type Tabs */}
          <div className="flex items-center gap-2 p-4 border-b border-white/5">
            {[
              { id: 'roundtrip', label: 'Round Trip' },
              { id: 'oneway', label: 'One Way' },
            ].map((type) => (
              <motion.button
                key={type.id}
                onClick={() => setTripType(type.id as 'roundtrip' | 'oneway')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                  tripType === type.id
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {type.label}
              </motion.button>
            ))}
            
            {/* Class Type Selector */}
            <div className="ml-auto">
              <select
                value={classType}
                onChange={(e) => setClassType(e.target.value)}
                className="bg-slate-800/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="economy">Economy</option>
                <option value="business">Business</option>
                <option value="first">First Class</option>
              </select>
            </div>
          </div>

          {/* Search Fields */}
          <div className="p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative">
              {/* From Field */}
              <div className="md:col-span-3 relative">
                <motion.div
                  className={cn(
                    "relative rounded-xl border transition-all duration-300",
                    activeField === 'from' 
                      ? "border-emerald-500/50 shadow-lg shadow-emerald-500/10" 
                      : "border-white/10"
                  )}
                >
                  <div className="flex items-center gap-2 p-3">
                    <Plane className="w-5 h-5 text-emerald-400 transform rotate-45" />
                    <div className="flex-1">
                      <label className="text-xs text-slate-500 block mb-1">From</label>
                      <input
                        type="text"
                        value={from}
                        onChange={(e) => handleFromChange(e.target.value)}
                        onFocus={() => {
                          setActiveField('from');
                          setShowFromSuggestions(true);
                          setFromSuggestions(filterAirports(from));
                        }}
                        onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                        placeholder="City or Airport"
                        className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* From Suggestions Dropdown */}
                {showFromSuggestions && fromSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    {fromSuggestions.map((airport) => (
                      <button
                        key={airport.code}
                        onMouseDown={() => selectAirport(airport, 'from')}
                        className="w-full p-3 flex items-center gap-3 hover:bg-slate-700/50 transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                          <span className="text-emerald-400 font-bold text-sm">{airport.code}</span>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{airport.city}</p>
                          <p className="text-slate-500 text-xs">{airport.name}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Swap Button */}
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
                <motion.button
                  onClick={swapLocations}
                  className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center hover:bg-slate-700 hover:border-emerald-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
                </motion.button>
              </div>

              {/* To Field */}
              <div className="md:col-span-3 relative">
                <motion.div
                  className={cn(
                    "relative rounded-xl border transition-all duration-300",
                    activeField === 'to' 
                      ? "border-emerald-500/50 shadow-lg shadow-emerald-500/10" 
                      : "border-white/10"
                  )}
                >
                  <div className="flex items-center gap-2 p-3">
                    <Plane className="w-5 h-5 text-purple-400 transform -rotate-45" />
                    <div className="flex-1">
                      <label className="text-xs text-slate-500 block mb-1">To</label>
                      <input
                        type="text"
                        value={to}
                        onChange={(e) => handleToChange(e.target.value)}
                        onFocus={() => {
                          setActiveField('to');
                          setShowToSuggestions(true);
                          setToSuggestions(filterAirports(to));
                        }}
                        onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                        placeholder="City or Airport"
                        className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* To Suggestions Dropdown */}
                {showToSuggestions && toSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    {toSuggestions.map((airport) => (
                      <button
                        key={airport.code}
                        onMouseDown={() => selectAirport(airport, 'to')}
                        className="w-full p-3 flex items-center gap-3 hover:bg-slate-700/50 transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                          <span className="text-purple-400 font-bold text-sm">{airport.code}</span>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{airport.city}</p>
                          <p className="text-slate-500 text-xs">{airport.name}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Departure Date */}
              <div className="md:col-span-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <motion.div
                      className="relative rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 p-3">
                        <Calendar className="w-5 h-5 text-emerald-400" />
                        <div>
                          <label className="text-xs text-slate-500 block mb-1">Departure</label>
                          <p className="text-white text-sm">
                            {departureDate ? format(departureDate, 'MMM dd') : 'Select'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-slate-800 border-white/10" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={departureDate}
                      onSelect={(date) => {
                        setDepartureDate(date);
                        if (returnDate && date && returnDate < date) {
                          setReturnDate(undefined);
                        }
                      }}
                      disabled={(date) => date < new Date()}
                      className="bg-slate-800 text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Return Date */}
              {tripType === 'roundtrip' && (
                <div className="md:col-span-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <motion.div
                        className="relative rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center gap-2 p-3">
                          <Calendar className="w-5 h-5 text-purple-400" />
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Return</label>
                            <p className="text-white text-sm">
                              {returnDate ? format(returnDate, 'MMM dd') : 'Select'}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-800 border-white/10" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={returnDate}
                        onSelect={setReturnDate}
                        disabled={(date) => 
                          date < new Date() || (departureDate ? date < departureDate : false)
                        }
                        className="bg-slate-800 text-white"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              {/* Passengers */}
              <div className={cn("md:col-span-2", tripType === 'oneway' && "md:col-span-3")}>
                <Popover>
                  <PopoverTrigger asChild>
                    <motion.div
                      className="relative rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 p-3">
                        <Users className="w-5 h-5 text-cyan-400" />
                        <div>
                          <label className="text-xs text-slate-500 block mb-1">Passengers</label>
                          <p className="text-white text-sm">{passengers}</p>
                        </div>
                      </div>
                    </motion.div>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 bg-slate-800 border-white/10" align="start">
                    <div className="flex items-center justify-between p-4">
                      <span className="text-white text-sm">Adults</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setPassengers(Math.max(1, passengers - 1))}
                          className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
                        >
                          <Minus className="w-4 h-4 text-white" />
                        </button>
                        <span className="text-white font-medium w-4 text-center">{passengers}</span>
                        <button
                          onClick={() => setPassengers(Math.min(9, passengers + 1))}
                          className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Search Button */}
              <div className={cn("md:col-span-2", tripType === 'oneway' && "md:col-span-1")}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={handleSearch}
                    disabled={isSearchDisabled}
                    className="w-full h-full min-h-[56px] bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Search className="w-5 h-5 mr-2" />
                        Search
                      </>
                    )}
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex flex-wrap items-center justify-center gap-3 mt-4"
      >
        <span className="text-slate-500 text-sm">Popular:</span>
        {['New York → London', 'Los Angeles → Tokyo', 'Paris → Dubai'].map((route, i) => (
          <motion.button
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.1 }}
            onClick={() => {
              const [fromCity, toCity] = route.split(' → ');
              setFrom(`${fromCity.trim()}`);
              setTo(`${toCity.trim()}`);
            }}
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            {route}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
