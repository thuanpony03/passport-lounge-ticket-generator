import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString + "T00:00:00");
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}

export function formatTime(timeString: string): string {
  if (!timeString) return "";
  return timeString;
}

export function calculateFlightDuration(
  departureTime: string,
  arrivalTime: string
): string {
  if (!departureTime || !arrivalTime) return "";

  const [depHour, depMin] = departureTime.split(":").map(Number);
  const [arrHour, arrMin] = arrivalTime.split(":").map(Number);

  let depTotalMin = depHour * 60 + depMin;
  let arrTotalMin = arrHour * 60 + arrMin;

  // If arrival is next day
  if (arrTotalMin < depTotalMin) {
    arrTotalMin += 24 * 60;
  }

  const durationMin = arrTotalMin - depTotalMin;
  const hours = Math.floor(durationMin / 60);
  const minutes = durationMin % 60;

  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}
