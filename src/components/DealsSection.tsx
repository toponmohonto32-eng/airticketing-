'use client';

import { motion } from 'framer-motion';
import { Clock, TrendingDown, Flame, ArrowRight, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const deals = [
  {
    airline: 'Emirates',
    route: 'New York → Dubai',
    originalPrice: 899,
    discountedPrice: 599,
    discount: 33,
    timeLeft: '2h 30m',
    seatsLeft: 12,
    totalSeats: 50,
    logo: '🛫',
  },
  {
    airline: 'Singapore Airlines',
    route: 'Los Angeles → Singapore',
    originalPrice: 1099,
    discountedPrice: 749,
    discount: 32,
    timeLeft: '5h 15m',
    seatsLeft: 8,
    totalSeats: 30,
    logo: '🛫',
  },
  {
    airline: 'Qatar Airways',
    route: 'London → Doha',
    originalPrice: 649,
    discountedPrice: 399,
    discount: 38,
    timeLeft: '1h 45m',
    seatsLeft: 5,
    totalSeats: 20,
    logo: '🛫',
  },
  {
    airline: 'Cathay Pacific',
    route: 'San Francisco → Hong Kong',
    originalPrice: 999,
    discountedPrice: 699,
    discount: 30,
    timeLeft: '8h 20m',
    seatsLeft: 15,
    totalSeats: 40,
    logo: '🛫',
  },
];

export default function DealsSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%)',
            top: '10%',
            right: '-10%',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4"
          >
            <Flame className="w-4 h-4" />
            Limited Time Offers
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Hot{' '}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Deals
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Don't miss out on these incredible savings - book before they're gone!
          </p>
        </motion.div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.route}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900/80 to-slate-800/50 border-white/5 hover:border-red-500/30 transition-all duration-300">
                <CardContent className="p-6">
                  {/* Discount Badge */}
                  <motion.div
                    className="absolute -right-8 top-4"
                    animate={{ rotate: [0, 5, 0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-10 py-1 text-sm font-bold transform rotate-45">
                      -{deal.discount}%
                    </div>
                  </motion.div>

                  <div className="flex items-start gap-4">
                    {/* Airline Logo */}
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-white/10 text-3xl">
                      {deal.logo}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-white font-semibold">{deal.airline}</p>
                          <p className="text-slate-400 text-sm">{deal.route}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-slate-500 line-through text-sm">${deal.originalPrice}</p>
                          <p className="text-3xl font-bold text-white">${deal.discountedPrice}</p>
                        </div>
                      </div>

                      {/* Seats Progress */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-slate-500 text-xs">Seats available</span>
                          <span className="text-red-400 text-xs font-medium">
                            {deal.seatsLeft} left
                          </span>
                        </div>
                        <Progress 
                          value={(deal.seatsLeft / deal.totalSeats) * 100} 
                          className="h-2 bg-slate-700"
                        />
                      </div>

                      {/* Time Left & Action */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{deal.timeLeft}</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-medium hover:from-red-600 hover:to-orange-600 transition-all"
                        >
                          <Zap className="w-4 h-4" />
                          Grab Deal
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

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
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 text-red-400 font-medium hover:bg-red-500/20 transition-all duration-300"
          >
            View All Deals
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
