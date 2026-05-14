"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { ArrowCircleRight, Diamond } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";


export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax and reveal effects linked to scroll
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* YouTube Background Video */}
      <div className="absolute inset-0 z-0 pointer-events-none scale-110">
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Darkening layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black z-10" />
        
        <iframe
          src="https://www.youtube.com/embed/lU8YZLwTljs?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist=lU8YZLwTljs&playsinline=1"
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Background Video"
        />
      </div>

      {/* Content Container */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="container relative z-20 mx-auto px-4 text-center"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <Diamond className="w-4 h-4 text-white/80" weight="fill" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/80 uppercase">
              Next-Gen AEC Solutions
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white leading-[1.1]"
          >
            Building Smarter Infrastructure <br className="hidden md:block" />
            with <span className="italic font-serif">BIM Excellence</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Providing collaborative Virtual Design, Construction, and Project Management services leveraging Building Information Modelling (BIM) technology.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pt-6"
          >
            <Button 
              size="lg" 
              className="h-14 px-10 rounded-full bg-[#5EBB46] hover:bg-[#4E9D3B] text-white font-bold uppercase tracking-widest text-xs gap-3 group transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(94,187,70,0.5)]"
            >
              Let&apos;s Connect
              <ArrowCircleRight size={24} weight="bold" className="transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
