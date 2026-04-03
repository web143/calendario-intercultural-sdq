"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Share2, Copy, Check } from "lucide-react";
import { Activity } from "@/data/activities";
import { shareActivity } from "@/utils/sharing";
import { useState } from "react";

interface ActivityModalProps {
  activity: Activity | null;
  onClose: () => void;
}

export default function ActivityModal({ activity, onClose }: ActivityModalProps) {
  const [copied, setCopied] = useState(false);

  if (!activity) return null;

  const handleShare = async () => {
    const result = await shareActivity(activity);
    if (result === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopy = async () => {
    const text = `${activity.name}\n${activity.description}\n📍 ${activity.location}\n🏙️ ${activity.extendedDescription}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-[#F2EDE3] border-4 border-[#1A1208] shadow-[8px_8px_0px_0px_rgba(26,18,8,1)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Accent */}
          <div className="h-4 bg-[#E8420F]" />
          
          <button 
            onClick={onClose}
            aria-label="Cerrar modal"
            className="absolute top-6 right-4 p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-[#1A1208]" />
          </button>

          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl md:text-4xl" aria-hidden="true">{activity.emoji}</span>
              <h2 id="modal-title" className="text-2xl md:text-3xl font-bebas tracking-tight text-[#1A1208] leading-none uppercase">
                {activity.name}
              </h2>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 text-[#1A1208]/80 group">
                <MapPin className="w-5 h-5 mt-1 text-[#E8420F] shrink-0" />
                <p className="text-base md:text-lg font-dm-sans leading-snug">
                  {activity.location}
                </p>
              </div>
              
              <div className="flex items-start gap-3 text-[#1A1208]/80">
                <Calendar className="w-5 h-5 mt-1 text-[#E8420F] shrink-0" />
                <p className="text-base md:text-lg font-dm-sans uppercase tracking-wider font-medium">
                  {activity.id.includes('mon') ? 'Lunes 28 Dic' : 
                   activity.id.includes('tue') ? 'Martes 29 Dic' :
                   activity.id.includes('wed') ? 'Miércoles 30 Dic' :
                   activity.id.includes('thu') ? 'Jueves 31 Dic' :
                   activity.id.includes('fri') ? 'Viernes 01 Ene' :
                   activity.id.includes('sat') ? 'Sábado 02 Ene' : 'Domingo 03 Ene'}
                </p>
              </div>
            </div>

            <div className="bg-white/50 border-l-4 border-[#E8420F] p-4 mb-6 italic text-[#1A1208]/90 font-dm-sans text-sm md:text-base">
              "{activity.description}"
            </div>

            <div className="space-y-3">
              <h3 className="font-bebas text-lg md:text-xl uppercase tracking-widest text-[#E8420F]">
                Detalles del Evento
              </h3>
              <p className="text-[#1A1208] leading-relaxed font-dm-sans text-base md:text-lg">
                {activity.extendedDescription}
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-[#1A1208]/10 flex flex-wrap gap-4 justify-between items-center">
              <div className="flex gap-2">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#1A1208] text-[#F2EDE3] text-xs font-dm-sans uppercase tracking-widest font-bold hover:bg-[#E8420F] transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Compartir
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 border border-[#1A1208] text-[#1A1208] text-xs font-dm-sans uppercase tracking-widest font-bold hover:bg-black/5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>
              <button 
                onClick={onClose}
                className="font-bebas text-lg px-6 py-2 bg-[#E8420F] text-[#F2EDE3] hover:bg-[#1A1208] transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
