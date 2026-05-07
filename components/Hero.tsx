"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/hero.png"
          alt="Luxury Villa at Sunset"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-blue/40 via-transparent to-ocean-blue/60" />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6 border-white/30">
              <Star className="text-soft-gold w-4 h-4 fill-soft-gold" />
              <span className="text-white text-sm font-semibold tracking-wider uppercase">The Peak of Mediterranean Luxury</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 leading-[1.1]">
              Escape to <br />
              <span className="text-warm-peach">Eternal Summer</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-white/90 max-w-2xl mb-10 leading-relaxed font-light">
              Experience the ultimate summer luxury at Aura Vista. A classic Mediterranean-inspired resort where the sunset never ends.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-sunset-orange text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-xl hover:shadow-sunset-orange/30 group">
                Reserve Your Stay
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all border-white/40">
                Explore Villa
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Info Cards (Glassmorphism) */}
      <div className="absolute bottom-10 left-0 right-0 z-10 hidden lg:block px-6">
        <div className="max-w-7xl mx-auto flex justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="glass p-6 rounded-3xl flex-1 border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <MapPin className="text-white" />
              </div>
              <div>
                <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Location</p>
                <p className="text-white font-medium">Amalfi Coast, Italy</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="glass p-6 rounded-3xl flex-1 border-white/20"
          >
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Temperature</p>
              <p className="text-white font-medium">28°C / 82°F • Sunny</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="glass p-6 rounded-3xl flex-1 border-white/20"
          >
            <div>
              <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Villa Rating</p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-soft-gold fill-soft-gold" />
                ))}
                <span className="text-white ml-2">4.9 (120 Reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
