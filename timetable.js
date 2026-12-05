// River Rail's public timetable, shared by the page and the action bridge. All made up.

/**
 * The timetable. Prices are in euros per ticket.
 */
import { EasyPassStore } from "./easy-pass-store.js";

export const TRAINS = [
  { id: "RR101", from: "Berlin", to: "Munich", time: "08:15", hours: 4.5, price: 49, stepFree: true },
  { id: "RR205", from: "Berlin", to: "Hamburg", time: "09:40", hours: 1.8, price: 25, stepFree: true },
  { id: "RR318", from: "Paris", to: "Amsterdam", time: "10:05", hours: 3.3, price: 59, stepFree: false },
  { id: "RR422", from: "Vienna", to: "Prague", time: "13:30", hours: 4.0, price: 29, stepFree: false },
  { id: "RR530", from: "Munich", to: "Zurich", time: "16:50", hours: 3.5, price: 45, stepFree: true },
];

/**
 * Most tickets of one train in the basket.
 */
export const MAX_TICKETS = 6;

/**
 * Format a whole-euro amount as the page shows it.
 *
 * :param euros: The amount in euros.
 * :return: Text such as "€49".
 */
export function euro(euros) {
  // Shows the visitor's own currency too when their Easy Pass asks for it.
  return EasyPassStore.money(euros);
}
