"use client";

import { motion } from "framer-motion";
import { Activity, Day } from "@/data/activities";

interface DayCellProps {
  day: Day;
  delay: number;
  onActivityClick: (activity: Activity) => void;
}

export default function DayCell({ day, delay, onActivityClick }: DayCellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.6, ease: "easeOut" }}
      className={`relative min-h-[280px] p-4 border-r border-[#1A1208]/10 last:border-r-0 flex flex-col group transition-all duration-300
        ${day.isHighlighted ? "bg-[#E8420F] text-[#F2EDE3] border-r-0" : "bg-transparent text-[#1A1208]"}
      `}
    >
      {/* Date Header */}
      <div className="mb-6 flex flex-col gap-0.5">
        <span className={`font-bebas text-3xl leading-none tracking-tight uppercase ${day.isHighlighted ? "text-[#F2EDE3]" : "text-[#1A1208]"}`}>
          {day.dayName}
        </span>
        <span className={`font-dm-sans text-xs uppercase tracking-[0.2em] opacity-70 ${day.isHighlighted ? "text-[#F2EDE3]" : "text-[#1A1208]"}`}>
          {day.date}
        </span>
      </div>

      {/* Activities */}
      <div className="flex-grow space-y-4">
        {day.activities.map((activity) => (
          <motion.div
            key={activity.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onActivityClick(activity)}
            className={`cursor-pointer p-3 border-2 transition-all duration-300
              ${day.isHighlighted 
                ? "bg-[#1A1208] border-transparent text-[#F2EDE3] shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]" 
                : "bg-white border-transparent hover:border-[#E8420F] shadow-[4px_4px_0px_0px_rgba(26,18,8,0.1)] hover:shadow-[6px_6px_0px_0px_rgba(232,66,15,1)]"
              }
            `}
          >
            <div className="flex gap-2 items-start">
              <span className="text-xl shrink-0 -mt-0.5">{activity.emoji}</span>
              <div className="flex flex-col">
                <span className="font-bebas text-lg leading-tight tracking-tight uppercase line-clamp-2">
                  {activity.name}
                </span>
                <span className={`text-[10px] uppercase tracking-widest mt-1 font-bold ${day.isHighlighted ? "text-[#E8420F]" : "text-[#E8420F]"}`}>
                  Ver Más
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Friday Pulse Animation Overlay */}
      {day.isHighlighted && (
        <motion.div
          animate={{
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[#F2EDE3] pointer-events-none mix-blend-overlay"
        />
      )}
      
      {/* Decorative line below */}
      <div className={`mt-6 w-8 h-1 ${day.isHighlighted ? "bg-[#F2EDE3]" : "bg-[#E8420F]"}`} />
    </motion.div>
  );
}
