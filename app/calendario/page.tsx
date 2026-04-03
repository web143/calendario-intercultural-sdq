"use client";

import { motion } from "framer-motion";
import CalendarGrid from "@/components/CalendarGrid";

export default function CalendarioPage() {
  return (
    <main className="min-h-screen bg-[#F2EDE3] p-4 md:p-12 lg:p-20 font-dm-sans selection:bg-[#E8420F] selection:text-white">
      {/* Header Poster Style */}
      <header className="max-w-[1440px] mx-auto mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end gap-2 md:gap-6 mb-6"
        >
          <h1 className="font-bebas text-8xl md:text-[180px] leading-[0.8] text-[#E8420F] tracking-tighter uppercase">
            Semana
          </h1>
          <div className="flex flex-col mb-1 md:mb-4">
            <h2 className="font-bebas text-4xl md:text-6xl text-[#1A1208]/40 leading-none uppercase tracking-tight">
              @Santo Domingo
            </h2>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div className="flex gap-3 items-center">
            <span className="px-4 py-2 bg-[#E8420F] text-white font-bebas text-2xl tracking-widest uppercase">
              Intercultural
            </span>
            <span className="text-[#1A1208] text-sm md:text-lg font-dm-sans font-medium tracking-tight uppercase">
              República Dominicana · Dic 28 – Ene 3
            </span>
          </div>
          
          <div className="max-w-md text-right hidden lg:block">
            <p className="text-[#1A1208]/70 text-sm italic font-dm-sans leading-relaxed uppercase tracking-wider">
              Guía de inmersión cultural, tradiciones dominicanas e intercambio intercultural en el corazón del Caribe.
            </p>
          </div>
        </motion.div>

        {/* Thick Divider */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.6, duration: 1, ease: "easeInOut" }}
          className="h-2 bg-[#1A1208] mt-10 mb-2" 
        />
        <div className="h-0.5 bg-[#1A1208] mb-12" />
      </header>

      {/* Main Grid */}
      <section className="max-w-[1440px] mx-auto shadow-[20px_20px_60px_rgba(26,18,8,0.05)]">
        <CalendarGrid />
      </section>

      {/* Footer */}
      <footer className="max-w-[1440px] mx-auto mt-24 pt-12 border-t border-[#1A1208]/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-dm-sans font-bold text-[#1A1208] tracking-widest uppercase">
            Haniel Cruz · 21-0781
          </p>
          <p className="text-xs font-dm-sans text-[#1A1208]/50 uppercase tracking-widest">
            Educación Constitucional UNB306
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="h-4 w-1 bg-[#E8420F]" />
          <span className="font-bebas text-3xl text-[#1A1208] tracking-widest">
            SDQ 2026
          </span>
        </div>
      </footer>
    </main>
  );
}
