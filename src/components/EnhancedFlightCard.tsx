'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Plane, Clock, Star, Wifi, Coffee, Monitor, Battery, ChevronDown,
  ChevronUp, Heart, Share2, Zap, TrendingDown, TrendingUp, Shield,
  Luggage, Headphones, Check, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { format, formatDuration, intervalToDuration } from 'date-fns';

interface FlightCardProps {
  flight: {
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
  };
  index: number;
  onSelect: () => void;
}

export default function EnhancedFlightCard({ flight, index, onSelect }: FlightCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Calculate price difference
  const priceDiff = flight.averagePrice - flight.price;
  const savingsPercent = Math.round((priceDiff / flight.averagePrice) * 100);
  const isGoodDeal = savingsPercent > 10;

  // Format times
  const departureTime = format(new Date(flight.departureTime), 'HH:mm');
  const arrivalTime = format(new Date(flight.arrivalTime), 'HH:mm');
  
  // Format duration
  const formatFlightDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Get price trend
  const getPriceTrend = () => {
    if (!flight.priceHistory || flight.priceHistory.length < 2) return 'stable';
    const recent = flight.priceHistory.slice(-3);
    const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
    if (flight.price < avg * 0.95) return 'down';
    if (flight.price > avg * 1.05) return 'up';
    return 'stable';
  };

  const priceTrend = getPriceTrend();

  // Seats urgency
  const seatsPercentage = (flight.availableSeats / flight.totalSeats) * 100;
  const isUrgent = seatsPercentage < 20;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="relative overflow-hidden bg-slate-900/50 border-white/5 hover:border-emerald-500/20 transition-all duration-300">
        {/* Good Deal Banner */}
        {isGoodDeal && (
          <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            className="absolute top-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-4 py-1 rounded-br-lg z-10"
          >
            <Zap className="w-3 h-3 inline mr-1" />
            SAVE {savingsPercent}% • Great Deal
          </motion.div>
        )}

        <CardContent className="p-0">
          {/* Main Content */}
          <div className="p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Airline Info */}
              <div className="flex items-center gap-3 lg:w-44 flex-shrink-0">
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-white/5"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                >
                  <Plane className="w-6 h-6 text-emerald-400" />
                </motion.div>
                <div>
                  <p className="text-white font-medium text-sm">{flight.airline.name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-slate-400 text-xs">{flight.airline.rating}</span>
                  </div>
                  <p className="text-slate-600 text-xs">{flight.flightNumber}</p>
                </div>
              </div>

              {/* Flight Timeline */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  {/* Departure */}
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-white">{departureTime}</p>
                    <p className="text-cyan-400 font-medium">{flight.departureAirport.code}</p>
                    <p className="text-slate-500 text-xs">{flight.departureAirport.city}</p>
                  </div>

                  {/* Duration & Stops */}
                  <div className="flex-1 mx-4">
                    <div className="relative flex items-center justify-center">
                      {/* Timeline */}
                      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/50 via-slate-600 to-purple-500/50" />
                      
                      {/* Animated Plane */}
                      <motion.div
                        className="relative z-10 bg-slate-900 px-2"
                        animate={{
                          x: [-20, 20, -20],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Plane className="w-4 h-4 text-emerald-400 transform rotate-90" />
                      </motion.div>
                    </div>

                    <div className="text-center mt-2">
                      <p className="text-white text-sm font-medium">{formatFlightDuration(flight.duration)}</p>
                      {flight.stops === 0 ? (
                        <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 text-xs mt-1">
                          Direct Flight
                        </Badge>
                      ) : (
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Badge variant="outline" className="text-amber-400 border-amber-500/30 text-xs">
                            {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                          </Badge>
                          {flight.stopLocations && (
                            <span className="text-slate-500 text-xs">
                              via {flight.stopLocations.join(', ')}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Arrival */}
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-white">{arrivalTime}</p>
                    <p className="text-purple-400 font-medium">{flight.arrivalAirport.code}</p>
                    <p className="text-slate-500 text-xs">{flight.arrivalAirport.city}</p>
                  </div>
                </div>

                {/* Quick Amenities */}
                <div className="flex items-center justify-center gap-3 mt-3">
                  {flight.amenities?.wifi && (
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <Wifi className="w-3 h-3" />
                      WiFi
                    </div>
                  )}
                  {flight.amenities?.meals && (
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <Coffee className="w-3 h-3" />
                      Meals
                    </div>
                  )}
                  {flight.amenities?.entertainment && (
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <Monitor className="w-3 h-3" />
                      Entertainment
                    </div>
                  )}
                  {flight.carbonOffset && (
                    <div className="flex items-center gap-1 text-emerald-400 text-xs">
                      <Shield className="w-3 h-3" />
                      Carbon Offset
                    </div>
                  )}
                </div>
              </div>

              {/* Price Section */}
              <div className="lg:w-40 flex-shrink-0">
                <div className="flex flex-col items-end">
                  {/* Price Trend */}
                  <div className="flex items-center gap-2 mb-1">
                    {priceTrend === 'down' && (
                      <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        Dropping
                      </Badge>
                    )}
                    {priceTrend === 'up' && (
                      <Badge className="bg-red-500/20 text-red-400 text-xs">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Rising
                      </Badge>
                    )}
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    {isGoodDeal && (
                      <p className="text-slate-500 text-sm line-through">
                        ${flight.averagePrice}
                      </p>
                    )}
                    <p className="text-3xl font-bold text-white">${flight.price}</p>
                    <p className="text-slate-500 text-xs">per person</p>
                  </div>

                  {/* Seats Urgency */}
                  <div className="w-full mt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className={cn(
                        "font-medium",
                        isUrgent ? "text-red-400" : "text-slate-400"
                      )}>
                        {isUrgent && <AlertCircle className="w-3 h-3 inline mr-1" />}
                        {flight.availableSeats} seats left
                      </span>
                    </div>
                    <Progress 
                      value={seatsPercentage} 
                      className={cn(
                        "h-1.5 bg-slate-700",
                        seatsPercentage < 20 && "[&>div]:bg-red-500",
                        seatsPercentage < 40 && seatsPercentage >= 20 && "[&>div]:bg-amber-500"
                      )}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 mt-3 w-full">
                    <Button
                      onClick={onSelect}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold"
                    >
                      Select
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsLiked(!isLiked)}
                      className={cn(
                        "border-white/10",
                        isLiked ? "text-red-400 border-red-500/30" : "text-slate-400"
                      )}
                    >
                      <Heart className={cn("w-4 h-4", isLiked && "fill-red-400")} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Expand Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors py-3 border-t border-white/5 text-sm"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Details
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                View Details
              </>
            )}
          </button>

          {/* Expanded Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden bg-slate-800/30"
              >
                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Flight Details */}
                  <div>
                    <h4 className="text-slate-500 text-xs mb-2 uppercase">Flight</h4>
                    <p className="text-white text-sm mb-1">{flight.aircraftType}</p>
                    <p className="text-slate-400 text-sm capitalize">{flight.classType} Class</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Luggage className="w-3 h-3 text-slate-400" />
                      <span className="text-slate-400 text-xs">23kg baggage</span>
                    </div>
                  </div>

                  {/* Times */}
                  <div>
                    <h4 className="text-slate-500 text-xs mb-2 uppercase">Schedule</h4>
                    <p className="text-white text-sm">
                      Depart: {format(new Date(flight.departureTime), 'MMM d, HH:mm')}
                    </p>
                    <p className="text-white text-sm">
                      Arrive: {format(new Date(flight.arrivalTime), 'MMM d, HH:mm')}
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      Total: {formatFlightDuration(flight.duration)}
                    </p>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="text-slate-500 text-xs mb-2 uppercase">Amenities</h4>
                    <div className="space-y-1">
                      {[
                        { label: 'WiFi', value: flight.amenities?.wifi },
                        { label: 'Meals', value: flight.amenities?.meals },
                        { label: 'Entertainment', value: flight.amenities?.entertainment },
                        { label: 'Power Outlets', value: flight.amenities?.powerOutlets },
                      ].map((amenity) => (
                        <div key={amenity.label} className="flex items-center gap-2">
                          <div className={cn(
                            "w-4 h-4 rounded-full flex items-center justify-center",
                            amenity.value ? "bg-emerald-500/20" : "bg-slate-700"
                          )}>
                            {amenity.value && <Check className="w-2 h-2 text-emerald-400" />}
                          </div>
                          <span className={cn(
                            "text-xs",
                            amenity.value ? "text-slate-300" : "text-slate-500"
                          )}>
                            {amenity.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price Analysis */}
                  <div>
                    <h4 className="text-slate-500 text-xs mb-2 uppercase">Price Analysis</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-xs">Average:</span>
                        <span className="text-white text-sm">${flight.averagePrice}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-xs">Your price:</span>
                        <span className="text-emerald-400 text-sm font-medium">${flight.price}</span>
                      </div>
                      {isGoodDeal && (
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400 text-xs">You save:</span>
                          <span className="text-emerald-400 text-sm font-medium">${priceDiff}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}
