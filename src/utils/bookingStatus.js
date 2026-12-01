const ACTIVE_STATUSES = ["upcoming", "confirmed", "pending"];

export const isBookingActive = (status) => ACTIVE_STATUSES.includes(status);
