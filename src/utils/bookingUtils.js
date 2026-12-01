export function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function toHour12(hour) {
  return hour % 12 === 0 ? 12 : hour % 12;
}

function toAmPm(hour) {
  return hour % 24 >= 12 ? "PM" : "AM";
}

export function formatHour(hour) {
  return `${toHour12(hour)}:00 ${toAmPm(hour)}`;
}

export function formatTimeRange(startHour, endHour) {
  const samePeriod = toAmPm(startHour) === toAmPm(endHour);
  const startLabel = samePeriod ? `${toHour12(startHour)}:00` : formatHour(startHour);
  return `${startLabel}–${formatHour(endHour)}`;
}

export function formatLongDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatMonthDay(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatDuration(startHour, endHour) {
  const hours = endHour - startHour;
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export function formatDayWithWeekday(isoDate) {
  const dateObj = new Date(`${isoDate}T00:00:00`);
  const weekday = dateObj.toLocaleDateString("en-US", { weekday: "long" });
  const month = dateObj.toLocaleDateString("en-US", { month: "short" });
  return `${weekday}, ${dateObj.getDate()} ${month} ${dateObj.getFullYear()}`;
}

export function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatRange(startHour, endHour) {
  if (endHour === undefined) {
    endHour = startHour + 1;
  }
  return formatTimeRange(startHour, endHour);
}

export function buildAvailableSlots(openFrom, openTo, bookedHours, selectedDate) {
  const now = new Date();
  const isToday = selectedDate === todayISO();
  const availableSlots = [];

  for (let hour = openFrom; hour < openTo; hour++) {
    if (bookedHours.includes(hour)) continue;
    if (isToday && hour <= now.getHours()) continue;
    availableSlots.push(hour);
  }

  return availableSlots;
}

export function calculatePayment(price, depositPercent) {
  const deposit = Math.round((price * depositPercent) / 100);
  return {
    total: price,
    deposit,
    remaining: price - deposit,
  };
}

export function getGoogleMapsLinks(lat, lng) {
  return {
    place: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
  };
}

export function getFirstName(fullName = "") {
  return fullName.split(" ")[0] ?? "";
}

function getBookingStartTime(booking) {
  const [year, month, day] = booking.date.split("-").map(Number);
  return new Date(year, month - 1, day, booking.start);
}

function getBookingEndTime(booking) {
  const [year, month, day] = booking.date.split("-").map(Number);
  return new Date(year, month - 1, day, booking.end);
}

export function isUpcomingBooking(booking, now = new Date()) {
  const isActive = ["pending", "confirmed"].includes(booking.status);
  return isActive && getBookingEndTime(booking) > now;
}

export function sortBookingsNewestFirst(bookings) {
  return [...bookings].sort(
    (first, second) => getBookingStartTime(second) - getBookingStartTime(first),
  );
}

export function getUpcomingBookings(bookings, now = new Date()) {
  return bookings
    .filter((booking) => isUpcomingBooking(booking, now))
    .sort((first, second) => getBookingStartTime(first) - getBookingStartTime(second));
}

export function getNextGame(bookings, now = new Date()) {
  const upcoming = getUpcomingBookings(bookings, now);
  if (upcoming.length > 0) return upcoming[0];

  const rejectedUpcoming = bookings
    .filter((booking) => booking.status === "rejected" && getBookingStartTime(booking) > now)
    .sort((first, second) => getBookingStartTime(first) - getBookingStartTime(second));

  return rejectedUpcoming[0] ?? null;
}

export function getGamesThisMonth(bookings, now = new Date()) {
  return bookings.filter((booking) => {
    if (booking.status !== "completed") return false;
    const [year, month] = booking.date.split("-").map(Number);
    return year === now.getFullYear() && month === now.getMonth() + 1;
  }).length;
}