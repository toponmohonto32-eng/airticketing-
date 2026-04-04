'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Clock, X, Plane, ArrowRight, Calendar, Users, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';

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

interface RecentSearchesProps {
  searches: RecentSearch[];
  onSelect: (search: RecentSearch) => void;
  onClear: () => void;
  onRemove: (id: string) => void;
}

export default function RecentSearches({ searches, onSelect, onClear, onRemove }: RecentSearchesProps) {
  if (searches.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-slate-400">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-medium">Recent Searches</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-slate-500 hover:text-red-400 text-xs"
        >
          <Trash2 className="w-3 h-3 mr-1" />
          Clear All
        </Button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <AnimatePresence>
          {searches.map((search, index) => (
            <motion.div
              key={search.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="relative min-w-[280px] bg-slate-800/50 border-white/5 hover:border-emerald-500/30 cursor-pointer transition-all duration-300 group"
                onClick={() => onSelect(search)}
              >
                <CardContent className="p-3">
                  {/* Route */}
                  <div className="flex items-center gap-2 mb-2">
                    <Plane className="w-4 h-4 text-emerald-400 transform rotate-45" />
                    <span className="text-white font-medium">{search.fromCity}</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                    <span className="text-white font-medium">{search.toCity}</span>
                    {search.lowestPrice && (
                      <Badge className="ml-auto bg-emerald-500/20 text-emerald-400 text-xs">
                        ${search.lowestPrice}
                      </Badge>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(search.departureDate), 'MMM d')}
                      {search.returnDate && (
                        <> - {format(new Date(search.returnDate), 'MMM d')}</>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {search.passengers}
                    </div>
                    <Badge variant="outline" className="text-xs border-white/10 text-slate-400">
                      {search.classType}
                    </Badge>
                  </div>

                  {/* Time Ago */}
                  <div className="mt-2 text-xs text-slate-500">
                    {formatDistanceToNow(new Date(search.searchedAt), { addSuffix: true })}
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(search.id);
                    }}
                    className="absolute top-2 right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
