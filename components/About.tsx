"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  "Infinity Pool overlooking the Amalfi Coast",
  "Private Michellin-star Chef service",
  "Direct access to a secluded beach",
  "24/7 Personal concierge and butler",
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sunset-orange font-bold uppercase tracking-widest text-sm mb-4 block">
              The Aura Vista Experience
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-ocean-blue mb-8 leading-tight">
              A Symphony of <span className="text-sunset-orange italic font-serif">Sun, Sea,</span> and Sophistication
            </h2>
            <p className="text-xl text-ocean-blue/70 mb-8 leading-relaxed">
              Nestled on the cliffside of the Amalfi Coast, Aura Vista offers a unique blend of classic Mediterranean architecture and modern luxury. Every detail has been curated to provide an atmosphere of tranquility and prestige.
            </p>
            
            <div className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-warm-peach/20 rounded-full flex items-center justify-center">
                    <Check className="text-sunset-orange w-4 h-4" />
                  </div>
                  <span className="text-ocean-blue/80 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <button className="border-2 border-ocean-blue text-ocean-blue hover:bg-ocean-blue hover:text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300">
              Learn More About Our Story
            </button>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl z-10 border-8 border-white">
              <Image
                src="/about.png"
                alt="Luxury Lounge"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-warm-peach rounded-full blur-3xl opacity-30 z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-sunset-orange rounded-full blur-3xl opacity-20 z-0" />
            
            {/* Stats Card Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-6 md:right-10 glass p-8 rounded-3xl shadow-2xl z-20 border-white/40 max-w-[240px]"
            >
              <p className="text-4xl font-display font-bold text-ocean-blue mb-1">15+</p>
              <p className="text-ocean-blue/60 font-semibold uppercase tracking-wider text-xs">Years of Excellence in Hospitality</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
