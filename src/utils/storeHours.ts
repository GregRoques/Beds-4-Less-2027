import { HOURS } from "../config/business";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface StoreStatus {
  isOpenDay: boolean;
  isOpenNow: boolean;
}

/** Works in the store's time zone, whatever the visitor's own zone is. */
export const getStoreStatus = (now: Date): StoreStatus => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: HOURS.timeZone,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const valueOf = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const isOpenDay = HOURS.openDays.includes(WEEKDAYS.indexOf(valueOf("weekday")));
  const hour = Number(valueOf("hour"));
  return { isOpenDay, isOpenNow: isOpenDay && hour >= HOURS.opensAt && hour < HOURS.closesAt };
};
