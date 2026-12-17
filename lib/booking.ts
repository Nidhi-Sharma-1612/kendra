import { webrez } from "@/data/site";

/**
 * Link into the WebRezPro booking engine. With a cabin's room type (invtype_id) WebRez opens on
 * that cabin alone; with dates it also runs the search for them, so the guest lands on the cabin's
 * price for their stay; num_adults fills in the guest count. Checked by hand on 2026-12-17
 * (Pine Needle and Mountain Laurel, Jan 12–15 2027).
 */
export function bookingUrl(webrezId?: number, checkin?: string, checkout?: string, guests?: number): string {
  const params = new URLSearchParams();
  if (webrezId) params.set("invtype_id", String(webrezId));
  params.set("location_id", String(webrez.locationId));
  if (checkin && checkout) {
    params.set("date_from", checkin.replaceAll("-", ""));
    params.set("date_to", checkout.replaceAll("-", ""));
  }
  if (guests) params.set("num_adults", String(guests));
  return `https://secure.webrez.com/hotel/${webrez.hotelId}/?${params}`;
}

export const calendarUrl = () => `https://secure.webrez.com/hotel/${webrez.hotelId}/calendar/?location_id=${webrez.locationId}`;
