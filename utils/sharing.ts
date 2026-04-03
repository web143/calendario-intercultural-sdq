import { Activity } from "@/data/activities";

export const shareActivity = async (activity: Activity) => {
  const text = `🎉 ¡Mira esta actividad en Santo Domingo! \n\n📍 ${activity.name}\n${activity.description}\n🏙️ Lugar: ${activity.location}\n\nDescubre más en nuestro Calendario Intercultural:`;
  const url = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: activity.name,
        text: text,
        url: url,
      });
      return true;
    } catch (err) {
      console.error("Error sharing:", err);
      return false;
    }
  } else {
    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      return "copied";
    } catch (err) {
      console.error("Error copying to clipboard:", err);
      return false;
    }
  }
};
