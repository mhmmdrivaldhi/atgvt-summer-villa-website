"use client";

import Link from "next/link";
import { Palmtree, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-ocean-blue text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-sunset-orange rounded-xl flex items-center justify-center shadow-lg">
                <Palmtree className="text-white w-6 h-6" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                AURA <span className="text-sunset-orange">VISTA</span>
              </span>
            </Link>
            <p className="text-white/60 text-lg max-w-sm mb-8">
              Redefining luxury living on the Amalfi Coast. An eternal summer awaits you at our private Mediterranean sanctuary.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-display font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Gallery", "Contact"].map((link) => (
                <li key={link}>
                  <Link 
                    href={`#${link.toLowerCase()}`} 
                    className="text-white/60 hover:text-sunset-orange transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-display font-bold mb-8">Stay Updated</h4>
            <p className="text-white/60 mb-6">Join our newsletter for exclusive offers and summer updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-sunset-orange transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-sunset-orange px-4 rounded-lg font-bold text-sm hover:bg-orange-600 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Aura Vista Luxury Resort. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors"
          >
            <span className="text-sm font-bold uppercase tracking-widest">Back to top</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-all">
              <ArrowUp size={18} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
