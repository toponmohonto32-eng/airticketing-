'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { 
  Shield, Globe, Zap, Clock, Headphones, CreditCard,
  Plane, Star, BadgeCheck, Sparkles
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Shield,
    title: 'Secure Booking',
    description: 'Your payment information is encrypted and secure with bank-level security',
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Access flights from 500+ airlines across 195+ countries worldwide',
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Instant Confirmation',
    description: 'Receive your booking confirmation within seconds of payment',
    color: 'yellow',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Our dedicated team is available around the clock to assist you',
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    description: 'Pay with credit cards, PayPal, or Apple Pay - whatever suits you',
    color: 'rose',
    gradient: 'from-rose-500 to-red-500',
  },
  {
    icon: Star,
    title: 'Best Price Guarantee',
    description: 'Found a lower price? We\'ll match it and give you an extra 10% off',
    color: 'amber',
    gradient: 'from-amber-500 to-yellow-500',
  },
];

const stats = [
  { value: '10M+', label: 'Happy Travelers', icon: Sparkles },
  { value: '500+', label: 'Partner Airlines', icon: Plane },
  { value: '4.9', label: 'App Store Rating', icon: Star },
  { value: '99%', label: 'Satisfaction Rate', icon: BadgeCheck },
];

// 3D Card Component with mouse tracking
function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="perspective-1000"
    >
      <Card className="relative overflow-hidden bg-slate-900/50 border-white/5 hover:border-white/10 transition-all duration-500 group h-full">
        <CardContent className="p-6 relative z-10">
          {/* Glow Effect */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
          />

          {/* Icon */}
          <motion.div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-4`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center">
              <Icon className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Content */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
            {feature.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {feature.description}
          </p>

          {/* Decorative Line */}
          <motion.div
            className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.gradient}`}
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(255,255,255,0.2) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="bg-gradient-to-r from-slate-900/80 via-slate-800/50 to-slate-900/80 border-white/5 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-2 md:grid-cols-4">
                {stats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 md:p-8 text-center border-r border-white/5 last:border-r-0 relative group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <div className="relative z-10">
                        <StatIcon className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                        <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                          {stat.value}
                        </p>
                        <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4"
          >
            <Sparkles className="w-4 h-4" />
            Why Choose Us
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            The{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              SkyVoyage
            </span>{' '}
            Advantage
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Experience the difference with our premium features designed to make your journey seamless
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          {['IATA Certified', 'SSL Secured', 'PCI Compliant', 'Trusted by 10M+'].map((badge, i) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="flex items-center gap-2 text-slate-500"
            >
              <BadgeCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-sm">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
