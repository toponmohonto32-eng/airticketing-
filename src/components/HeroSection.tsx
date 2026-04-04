'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Plane, Cloud, Sparkles } from 'lucide-react';

// 3D Airplane SVG Component
const Airplane3D = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 50"
    className={className}
    fill="currentColor"
  >
    <motion.path
      d="M95 25c0-1.5-1.5-3-3-3H45L30 5c-1-2-3-3-5-3h-5c-2 0-3 2-2 4l8 16H8l-5-8c-1-2-3-2-3 0v22c0 2 2 2 3 0l5-8h18l-8 16c-1 2 0 4 2 4h5c2 0 4-1 5-3l15-17h47c1.5 0 3-1.5 3-3z"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  </svg>
);

// Floating Particle Component
const Particle = ({ delay, duration, x, y }: { delay: number; duration: number; x: number; y: number }) => (
  <motion.div
    className="absolute w-1 h-1 bg-white rounded-full"
    initial={{ opacity: 0, x: 0, y: 0 }}
    animate={{
      opacity: [0, 1, 0],
      x: [0, x],
      y: [0, y],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  />
);

// Cloud Component
const CloudShape = ({ className, delay }: { className?: string; delay: number }) => (
  <motion.div
    className={`absolute ${className}`}
    initial={{ opacity: 0, x: -100 }}
    animate={{ 
      opacity: [0.1, 0.3, 0.1], 
      x: [-100, typeof window !== 'undefined' ? window.innerWidth + 100 : 1500] 
    }}
    transition={{
      duration: 60 + delay * 10,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    <Cloud className="w-32 h-20 text-white/10" />
  </motion.div>
);

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-8">
      {/* Animated Airplanes */}
      <motion.div
        className="absolute top-20 left-10 text-emerald-400/30"
        animate={{
          x: [0, 100, 0],
          y: [0, -30, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Plane className="w-16 h-16 transform rotate-45" />
      </motion.div>

      <motion.div
        className="absolute top-40 right-20 text-purple-400/20"
        animate={{
          x: [0, -80, 0],
          y: [0, 50, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Plane className="w-12 h-12 transform -rotate-12" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-1/4 text-blue-400/20"
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Plane className="w-10 h-10 transform rotate-12" />
      </motion.div>

      {/* Clouds */}
      <CloudShape className="top-32 left-0" delay={0} />
      <CloudShape className="top-48 right-0" delay={10} />
      <CloudShape className="bottom-20 left-1/3" delay={20} />

      {/* Floating Particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <Particle
          key={i}
          delay={i * 0.5}
          duration={5 + Math.random() * 5}
          x={(Math.random() - 0.5) * 200}
          y={(Math.random() - 0.5) * 200}
        />
      ))}

      {/* Main Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Glowing Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            World's #1 Flight Booking Platform
          </span>
        </motion.div>

        {/* Main Heading with 3D Effect */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-white via-white to-slate-300 bg-clip-text text-transparent">
              Discover Your Next
            </span>
            <motion.span
              className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-3xl -z-10"
              animate={{
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </span>
          <br />
          <motion.span
            className="relative inline-block bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0% center', '100% center', '0% center'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundSize: '200% auto',
            }}
          >
            Adventure
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Compare prices from 500+ airlines worldwide. Find the best deals, 
          <span className="text-emerald-400"> save up to 40%</span> on your next flight.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { value: '500+', label: 'Airlines' },
            { value: '10M+', label: 'Happy Travelers' },
            { value: '195+', label: 'Countries' },
            { value: '24/7', label: 'Support' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-slate-500 text-sm mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* 3D Animated Airplane */}
        <motion.div
          className="absolute -bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative">
              <Airplane3D className="w-32 h-16 text-emerald-400/50" />
              <motion.div
                className="absolute inset-0 blur-xl bg-emerald-400/30"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
