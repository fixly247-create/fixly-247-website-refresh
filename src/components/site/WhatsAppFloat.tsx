import { SOCIAL_LINKS } from "@/lib/site";
import { WhatsAppIcon } from "./BrandIcons";

export function WhatsAppFloat() {
  return (
    <a
      href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent("Hi Fixly 247! I'm interested in your outsourcing services and would like to discuss my business requirements.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
      <span className="wa-float__tip" role="tooltip">
        Chat with Us
      </span>
    </a>
  );
}
