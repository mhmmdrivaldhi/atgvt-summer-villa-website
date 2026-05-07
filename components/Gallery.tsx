"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

const images = [
  {
    src: "/hero.png",
    title: "Infinity Pool",
    category: "Exterior",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/bedroom.jpg",
    title: "Master Suite",
    category: "Interior",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/garden.jpg",
    title: "Secret Garden",
    category: "Nature",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/about.png",
    title: "Sunset Lounge",
    category: "Social",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "/dinner.jpg",
    title: "Beach Dinner",
    category: "Dining",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    src: "/night-vibes.jpg",
    title: "Night Vibes",
    category: "Social",
    span: "md:col-span-2 md:row-span-1",
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-ocean-blue text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-warm-peach font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Visual Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            A Glimpse into <span className="text-sunset-orange">Paradise</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60"
          >
            Explore the breathtaking architecture and serene environments of Aura Vista.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-3xl ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                <p className="text-sunset-orange font-bold text-sm uppercase tracking-widest mb-2">{img.category}</p>
                <h3 className="text-2xl font-display font-bold text-white mb-4">{img.title}</h3>
                <div className="flex items-center gap-2 text-white/70">
                  <Maximize2 size={18} />
                  <span className="text-sm font-medium">View Details</span>
                </div>
              </div>

              {/* Glass corner badge */}
              <div className="absolute top-6 right-6 glass p-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Maximize2 size={20} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
