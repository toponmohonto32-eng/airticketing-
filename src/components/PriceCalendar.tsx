'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingDown, TrendingUp, Minus, Calendar as CalendarIcon, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isBefore, isToday } from 'date-fns';

interface PriceData {
  date: Date;
  price: number;
  isCheapest: boolean;
  isMostExpensive: boolean;
  trend: 'up' | 'down' | 'stable';
}

interface PriceCalendarProps {
  from: string;
  to: string;
  onSelectDate: (date: Date) => void;
  selectedDate?: Date;
  onClose?: () => void;
}

export default function PriceCalendar({ from, to, onSelectDate, selectedDate, onClose }: PriceCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [priceData, setPriceData] = useState<Map<string, PriceData>>(new Map());
  const [loading, setLoading] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  // Generate mock price data (in real app, this would come from API)
  useEffect(() => {
    const generatePrices = () => {
      const today = new Date();
      const endDate = addDays(today, 90);
      const days = eachDayOfInterval({ start: today, end: endDate });
      
      const prices = new Map<string, PriceData>();
      let minPrice = Infinity;
      let maxPrice = 0;
      
      // First pass: generate prices
      days.forEach(day => {
        const basePrice = 300;
        const dayOfWeek = day.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
        const proximityFactor = Math.max(0.8, 1.5 - (day.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30) * 0.02);
        const randomFactor = 0.85 + Math.random() * 0.3;
        const weekendPremium = isWeekend ? 1.25 : 1;
        
        const price = Math.round(basePrice * proximityFactor * randomFactor * weekendPremium);
        
        if (price < minPrice) minPrice = price;
        if (price > maxPrice) maxPrice = price;
        
        prices.set(format(day, 'yyyy-MM-dd'), {
          date: day,
          price,
          isCheapest: false,
          isMostExpensive: false,
          trend: Math.random() > 0.5 ? 'down' : Math.random() > 0.5 ? 'up' : 'stable',
        });
      });
      
      // Second pass: mark cheapest and most expensive
      prices.forEach((data, key) => {
        if (data.price === minPrice) {
          prices.set(key, { ...data, isCheapest: true });
        }
        if (data.price === maxPrice) {
          prices.set(key, { ...data, isMostExpensive: true });
        }
      });
      
      setPriceData(prices);
    };
    
    generatePrices();
  }, [from, to]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Add padding for calendar grid
  const startDay = monthStart.getDay();
  const paddedDays = Array(startDay).fill(null).concat(days);

  const getPriceForDay = (day: Date): PriceData | undefined => {
    return priceData.get(format(day, 'yyyy-MM-dd'));
  };

  const getPriceColor = (data: PriceData | undefined): string => {
    if (!data) return 'bg-slate-800/50';
    const priceRatio = data.price / 500; // normalize against average
    if (priceRatio < 0.7) return 'bg-emerald-500/20 border-emerald-500/30';
    if (priceRatio < 0.9) return 'bg-teal-500/20 border-teal-500/30';
    if (priceRatio < 1.1) return 'bg-slate-700/50 border-slate-600/30';
    if (priceRatio < 1.3) return 'bg-orange-500/20 border-orange-500/30';
    return 'bg-red-500/20 border-red-500/30';
  };

  return (
    <Card className="bg-slate-900/95 backdrop-blur-xl border-white/10 shadow-2xl overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-emerald-400" />
            <h3 className="text-white font-semibold">Price Calendar</h3>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 px-4 py-2 bg-slate-800/30 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-emerald-500/30" />
            <span className="text-slate-400">Cheapest</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-orange-500/30" />
            <span className="text-slate-400">Moderate</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-red-500/30" />
            <span className="text-slate-400">Expensive</span>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            disabled={isBefore(currentMonth, new Date())}
            className="text-slate-400 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h4 className="text-white font-medium">
            {format(currentMonth, 'MMMM yyyy')}
          </h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="text-slate-400 hover:text-white"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 px-4 pb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-slate-500 text-xs py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 px-4 pb-4">
          {paddedDays.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} className="aspect-square" />;
            }

            const dayData = getPriceForDay(day);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isPast = isBefore(day, new Date()) && !isToday(day);
            const isCurrentDay = isToday(day);

            return (
              <motion.button
                key={format(day, 'yyyy-MM-dd')}
                onClick={() => dayData && !isPast && onSelectDate(day)}
                onMouseEnter={() => setHoveredDate(day)}
                onMouseLeave={() => setHoveredDate(null)}
                disabled={isPast || !dayData}
                className={cn(
                  "aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative transition-all",
                  isPast && "opacity-30 cursor-not-allowed",
                  !dayData && "cursor-default",
                  dayData && !isPast && !isSelected && "cursor-pointer hover:scale-105",
                  isSelected && "ring-2 ring-emerald-500 bg-emerald-500/20",
                  !isSelected && getPriceColor(dayData),
                  isCurrentDay && "ring-1 ring-white/30"
                )}
                whileHover={dayData && !isPast ? { scale: 1.05 } : {}}
                whileTap={dayData && !isPast ? { scale: 0.95 } : {}}
              >
                <span className={cn(
                  "font-medium",
                  isSelected ? "text-emerald-400" : "text-white"
                )}>
                  {format(day, 'd')}
                </span>
                {dayData && (
                  <span className={cn(
                    "text-[10px] font-bold",
                    dayData.isCheapest ? "text-emerald-400" : 
                    dayData.isMostExpensive ? "text-red-400" : "text-slate-400"
                  )}>
                    ${dayData.price}
                  </span>
                )}
                {dayData?.isCheapest && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1"
                  >
                    <TrendingDown className="w-3 h-3 text-emerald-400" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Hovered Date Info */}
        <AnimatePresence>
          {hoveredDate && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="px-4 pb-4"
            >
              {(() => {
                const data = getPriceForDay(hoveredDate);
                if (!data) return null;
                return (
                  <div className="bg-slate-800/50 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{format(hoveredDate, 'EEEE, MMMM d, yyyy')}</p>
                      <p className="text-slate-400 text-sm">Best price: ${data.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {data.trend === 'down' && (
                        <Badge className="bg-emerald-500/20 text-emerald-400">
                          <TrendingDown className="w-3 h-3 mr-1" />
                          Dropping
                        </Badge>
                      )}
                      {data.trend === 'up' && (
                        <Badge className="bg-red-500/20 text-red-400">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Rising
                        </Badge>
                      )}
                      {data.trend === 'stable' && (
                        <Badge className="bg-slate-500/20 text-slate-400">
                          <Minus className="w-3 h-3 mr-1" />
                          Stable
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Selection */}
        <div className="border-t border-white/5 p-4">
          <p className="text-slate-400 text-xs mb-2">Quick select:</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelectDate(new Date())}
              className="border-white/10 text-slate-300 hover:bg-white/5"
            >
              Today
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelectDate(addDays(new Date(), 7))}
              className="border-white/10 text-slate-300 hover:bg-white/5"
            >
              In 1 week
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelectDate(addDays(new Date(), 14))}
              className="border-white/10 text-slate-300 hover:bg-white/5"
            >
              In 2 weeks
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelectDate(addDays(new Date(), 30))}
              className="border-white/10 text-slate-300 hover:bg-white/5"
            >
              In 1 month
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
