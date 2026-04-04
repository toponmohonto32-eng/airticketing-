'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Bell, BellOff, TrendingDown, TrendingUp, Plus, Trash2, Clock, MapPin, DollarSign, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface PriceAlert {
  id: string;
  from: string;
  to: string;
  targetPrice: number;
  currentPrice: number;
  currency: string;
  createdAt: Date;
  lastChecked: Date;
  status: 'active' | 'triggered' | 'expired';
  trend: 'up' | 'down' | 'stable';
}

interface PriceAlertsProps {
  alerts: PriceAlert[];
  onAddAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt' | 'lastChecked' | 'currentPrice'>) => void;
  onRemoveAlert: (id: string) => void;
  onToggleAlert: (id: string) => void;
}

export default function PriceAlerts({ alerts, onAddAlert, onRemoveAlert, onToggleAlert }: PriceAlertsProps) {
  const [showForm, setShowForm] = useState(false);
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [targetPrice, setTargetPrice] = useState('');

  const handleAddAlert = () => {
    if (!fromCity || !toCity || !targetPrice) return;
    
    onAddAlert({
      from: fromCity,
      to: toCity,
      targetPrice: parseFloat(targetPrice),
      currency: 'USD',
      status: 'active',
      trend: 'stable',
    });
    
    setFromCity('');
    setToCity('');
    setTargetPrice('');
    setShowForm(false);
  };

  return (
    <Card className="bg-slate-900/80 backdrop-blur-xl border-white/5 overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            <h3 className="text-white font-semibold">Price Alerts</h3>
            {alerts.filter(a => a.status === 'active').length > 0 && (
              <Badge className="bg-amber-500/20 text-amber-400">
                {alerts.filter(a => a.status === 'active').length} active
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowForm(!showForm)}
            className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Alert
          </Button>
        </div>

        {/* Add Alert Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-800/30 border-b border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="text-slate-500 text-xs mb-1 block">From</label>
                    <Input
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      placeholder="JFK"
                      className="bg-slate-800/50 border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 text-xs mb-1 block">To</label>
                    <Input
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      placeholder="LAX"
                      className="bg-slate-800/50 border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 text-xs mb-1 block">Target Price ($)</label>
                    <Input
                      type="number"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      placeholder="299"
                      className="bg-slate-800/50 border-white/10 text-white"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <Button
                      onClick={handleAddAlert}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600"
                    >
                      Create Alert
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setShowForm(false)}
                      className="text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Alerts List */}
        <div className="divide-y divide-white/5">
          {alerts.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 mb-1">No price alerts yet</p>
              <p className="text-slate-500 text-sm">
                Set up alerts to get notified when prices drop
              </p>
            </div>
          ) : (
            alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "p-4 hover:bg-slate-800/30 transition-colors",
                  alert.status === 'triggered' && "bg-emerald-500/5"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Route */}
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      <span className="text-white font-medium">{alert.from}</span>
                      <span className="text-slate-500">→</span>
                      <span className="text-white font-medium">{alert.to}</span>
                    </div>

                    {/* Prices */}
                    <div className="flex items-center gap-3">
                      <div className="text-sm">
                        <span className="text-slate-500">Current: </span>
                        <span className="text-white font-medium">${alert.currentPrice}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-500">Target: </span>
                        <span className="text-emerald-400 font-medium">${alert.targetPrice}</span>
                      </div>
                    </div>

                    {/* Trend */}
                    {alert.trend === 'down' && (
                      <Badge className="bg-emerald-500/20 text-emerald-400">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        Dropping
                      </Badge>
                    )}
                    {alert.trend === 'up' && (
                      <Badge className="bg-red-500/20 text-red-400">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Rising
                      </Badge>
                    )}
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center gap-2">
                    {alert.status === 'triggered' && (
                      <Badge className="bg-emerald-500/20 text-emerald-400 animate-pulse">
                        <DollarSign className="w-3 h-3 mr-1" />
                        Target Hit!
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onToggleAlert(alert.id)}
                      className={cn(
                        "text-slate-400 hover:text-white",
                        alert.status === 'active' && "text-amber-400"
                      )}
                    >
                      {alert.status === 'active' ? (
                        <Bell className="w-4 h-4" />
                      ) : (
                        <BellOff className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveAlert(alert.id)}
                      className="text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Last Checked */}
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3 h-3" />
                  Last checked: {format(alert.lastChecked, 'MMM d, h:mm a')}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
