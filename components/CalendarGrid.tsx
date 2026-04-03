"use client";

import { useState } from "react";
import { activitiesData, Activity } from "@/data/activities";
import DayCell from "./DayCell";
import ActivityModal from "./ActivityModal";

export default function CalendarGrid() {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  return (
    <div className="w-full flex-grow flex flex-col overflow-y-auto md:overflow-hidden lg:overflow-hidden custom-scrollbar">
      {/* 7-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 border-y border-[#1A1208] bg-white/30 min-h-min md:flex-grow">
        {activitiesData.map((day, index) => (
          <DayCell 
            key={day.dayName} 
            day={day} 
            delay={0.1 * index}
            onActivityClick={(activity) => setSelectedActivity(activity)}
          />
        ))}
      </div>

      <ActivityModal 
        activity={selectedActivity} 
        onClose={() => setSelectedActivity(null)} 
      />
      
      {/* Small print-only note */}
      <div className="hidden print:block text-xs uppercase tracking-widest mt-8 font-dm-sans text-center">
        Calendario Intercultural de Santo Domingo - Generado el 03 de Abril, 2026
      </div>
    </div>
  );
}
