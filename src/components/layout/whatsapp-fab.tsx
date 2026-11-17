import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/contact-links";

/** Floating "Chat on WhatsApp" button, visible on every page. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Terviq on WhatsApp (opens in a new tab)"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-ink py-2 pr-2 pl-2 text-paper shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/10 transition-all duration-300 hover:pl-5 sm:right-8 sm:bottom-8"
    >
      <span className="hidden max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap transition-all duration-300 group-hover:max-w-40 sm:inline">
        Chat on WhatsApp
      </span>
      <span className="grid size-11 place-items-center rounded-full bg-[#25D366] text-white">
        <WhatsAppIcon className="size-6" />
      </span>
    </a>
  );
}
