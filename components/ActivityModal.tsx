"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Clock } from "lucide-react";
import { Activity } from "@/data/activities";

interface ActivityModalProps {
  activity: Activity | null;
  onClose: () => void;
}

export default function ActivityModal({ activity, onClose }: ActivityModalProps) {
  if (!activity) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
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
            className="absolute top-6 right-4 p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-[#1A1208]" />
          </button>

          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">{activity.emoji}</span>
              <h2 className="text-3xl font-bebas tracking-tight text-[#1A1208] leading-none uppercase">
                {activity.name}
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-[#1A1208]/80 group">
                <MapPin className="w-5 h-5 mt-1 text-[#E8420F]" />
                <p className="text-lg font-dm-sans leading-snug">
                  {activity.location}
                </p>
              </div>
              
              <div className="flex items-start gap-3 text-[#1A1208]/80">
                <Calendar className="w-5 h-5 mt-1 text-[#E8420F]" />
                <p className="text-lg font-dm-sans uppercase tracking-wider font-medium">
                  {activity.id.includes('mon') ? 'Lunes 28 Dic' : 
                   activity.id.includes('tue') ? 'Martes 29 Dic' :
                   activity.id.includes('wed') ? 'Miércoles 30 Dic' :
                   activity.id.includes('thu') ? 'Jueves 31 Dic' :
                   activity.id.includes('fri') ? 'Viernes 01 Ene' :
                   activity.id.includes('sat') ? 'Sábado 02 Ene' : 'Domingo 03 Ene'}
                </p>
              </div>
            </div>

            <div className="bg-white/50 border-l-4 border-[#E8420F] p-4 mb-8 italic text-[#1A1208]/90 font-dm-sans">
              "{activity.description}"
            </div>

            <div className="space-y-4">
              <h3 className="font-bebas text-xl uppercase tracking-widest text-[#E8420F]">
                Detalles del Evento
              </h3>
              <p className="text-[#1A1208] leading-relaxed font-dm-sans text-lg">
                {activity.extendedDescription}
              </p>
            </div>
            
            <div className="mt-10 pt-6 border-t border-[#1A1208]/10 flex justify-between items-center">
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-[#E8420F] text-white text-xs font-dm-sans uppercase tracking-widest font-bold">
                  Intercultural
                </span>
                <span className="px-3 py-1 border border-[#1A1208] text-[#1A1208] text-xs font-dm-sans uppercase tracking-widest">
                  {activity.location.includes('Zona Colonial') ? 'Histórico' : 'Cultural'}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="font-bebas text-lg px-6 py-2 bg-[#1A1208] text-[#F2EDE3] hover:bg-[#E8420F] transition-colors"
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
