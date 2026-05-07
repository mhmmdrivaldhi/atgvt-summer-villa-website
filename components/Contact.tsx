"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-cream-white relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sunset-orange/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-warm-peach/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-sunset-orange font-bold uppercase tracking-widest text-sm mb-4 block">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-ocean-blue mb-8">
                Ready for Your <br />
                <span className="text-sunset-orange">Luxury Escape?</span>
              </h2>
              <p className="text-xl text-ocean-blue/70 mb-12 max-w-md">
                Our concierge team is available 24/7 to assist with your reservation and any special requirements.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white shadow-lg rounded-2xl flex items-center justify-center text-sunset-orange group-hover:bg-sunset-orange group-hover:text-white transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-ocean-blue/50 text-sm font-bold uppercase tracking-widest">Call Us</p>
                    <p className="text-xl font-display font-bold text-ocean-blue">+39 081 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white shadow-lg rounded-2xl flex items-center justify-center text-sunset-orange group-hover:bg-sunset-orange group-hover:text-white transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-ocean-blue/50 text-sm font-bold uppercase tracking-widest">Email Us</p>
                    <p className="text-xl font-display font-bold text-ocean-blue">reservations@auravista.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white shadow-lg rounded-2xl flex items-center justify-center text-sunset-orange group-hover:bg-sunset-orange group-hover:text-white transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-ocean-blue/50 text-sm font-bold uppercase tracking-widest">Location</p>
                    <p className="text-xl font-display font-bold text-ocean-blue">Via Cristoforo Colombo, 17, Positano, Italy</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-white/40"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-ocean-blue/60 uppercase tracking-wider ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/50 border border-white/40 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-sunset-orange/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-ocean-blue/60 uppercase tracking-wider ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/50 border border-white/40 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-sunset-orange/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-ocean-blue/60 uppercase tracking-wider ml-1">Stay Period</label>
                  <select className="w-full bg-white/50 border border-white/40 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-sunset-orange/50 transition-all appearance-none">
                    <option>Summer Season (June - Sept)</option>
                    <option>Shoulder Season (April - May / Oct)</option>
                    <option>Winter Season (Nov - March)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-ocean-blue/60 uppercase tracking-wider ml-1">Special Requirements</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your dream stay..."
                    className="w-full bg-white/50 border border-white/40 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-sunset-orange/50 transition-all resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-ocean-blue text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-sunset-orange transition-all duration-300 shadow-xl group">
                  Send Inquiry
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
