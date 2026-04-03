"use client";

import { motion } from "framer-motion";
import CalendarGrid from "@/components/CalendarGrid";
import { activitiesData } from "@/data/activities";

export default function CalendarioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": activitiesData.flatMap(day => 
      day.activities.map((activity, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Event",
          "name": activity.name,
          "description": activity.description,
          "location": {
            "@type": "Place",
            "name": activity.location,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Santo Domingo",
              "addressRegion": "Distrito Nacional",
              "addressCountry": "DO"
            }
          },
          "startDate": `2025-${day.date.includes('Dic') ? '12' : '01'}-${day.date.split(' ')[1]}T10:00:00`,
          "image": "https://calendario-intercultural-sdq.vercel.app/icon.svg"
        }
      }))
    )
  };

  return (
    <main className="h-screen max-h-screen bg-[#F2EDE3] p-4 md:p-8 lg:p-12 font-dm-sans selection:bg-[#E8420F] selection:text-white flex flex-col overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Header Poster Style */}
      <header className="max-w-[1440px] w-full mx-auto mb-6 shrink-0">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end gap-2 md:gap-4 mb-2"
        >
          <h1 className="font-bebas text-6xl md:text-8xl lg:text-[120px] leading-[0.8] text-[#E8420F] tracking-tighter uppercase">
            Semana
          </h1>
          <div className="flex flex-col mb-1 md:mb-2">
            <h2 className="font-bebas text-3xl md:text-4xl lg:text-5xl text-[#1A1208]/40 leading-none uppercase tracking-tight">
              @Santo Domingo
            </h2>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2"
        >
          <div className="flex gap-3 items-center">
            <span className="px-3 py-1 bg-[#E8420F] text-white font-bebas text-xl md:text-2xl tracking-widest uppercase">
              Intercultural
            </span>
            <span className="text-[#1A1208] text-xs md:text-sm lg:text-base font-dm-sans font-medium tracking-tight uppercase">
              República Dominicana · Dic 28 – Ene 3
            </span>
          </div>
          
          <div className="max-w-md text-right hidden lg:block">
            <p className="text-[#1A1208]/70 text-[10px] md:text-xs italic font-dm-sans leading-relaxed uppercase tracking-wider">
              Guía de inmersión cultural, tradiciones dominicanas e intercambio intercultural en el corazón del Caribe.
            </p>
          </div>
        </motion.div>

        {/* Thick Divider */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.6, duration: 1, ease: "easeInOut" }}
          className="h-1.5 bg-[#1A1208] mt-4 mb-1" 
        />
        <div className="h-0.5 bg-[#1A1208] mb-4" />
      </header>

      {/* Main Grid */}
      <section className="max-w-[1440px] w-full mx-auto shadow-[20px_20px_60px_rgba(26,18,8,0.05)] flex-grow overflow-hidden flex flex-col">
        <CalendarGrid />
      </section>

      {/* Footer */}
      <footer className="max-w-[1440px] w-full mx-auto mt-6 pt-4 border-t border-[#1A1208]/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 pb-4">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-dm-sans font-bold text-[#1A1208] tracking-widest uppercase">
            Haniel Cruz · 21-0781
          </p>
          <p className="text-[10px] font-dm-sans text-[#1A1208]/50 uppercase tracking-widest">
            COMUNICACIÓN INTERCULTURAL
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="h-3 w-1 bg-[#E8420F]" />
          <span className="font-bebas text-xl md:text-2xl text-[#1A1208] tracking-widest">
            SDQ 2026
          </span>
        </div>
      </footer>
    </main>
  );
}
