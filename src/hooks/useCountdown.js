import { useState, useEffect } from "react";

function calcTimeLeft(targetDate) {
  const distance = new Date(targetDate).getTime() - Date.now();
  if (distance < 0) return null;
  return {
    days:    String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0"),
    hours:   String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0"),
    minutes: String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0"),
    seconds: String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0"),
  };
}

export function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calcTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}
