import { siteConfig } from "@/lib/site";

const { phone, address } = siteConfig;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Terviq, I'd like to discuss a software project. Could we schedule a call?";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${phone.raw}?text=${encodeURIComponent(message)}`;
}

export const telUrl = `tel:+${phone.raw}`;

/** Where "Book a call" goes: the scheduling link if configured, otherwise WhatsApp. */
export const bookingHref = siteConfig.bookingUrl || whatsappUrl();

export const addressLines = [
  address.street,
  `${address.locality}, ${address.region} ${address.postalCode}`,
  address.country,
];

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  addressLines.join(", "),
)}`;
