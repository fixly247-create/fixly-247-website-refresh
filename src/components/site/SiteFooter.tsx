import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./BrandIcons";
import { SocialLinks } from "./SocialLinks";
import { CONTACT, NAV_ITEMS, SOCIAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="r-foot">
      <div className="r-wrap">
        <div className="r-foot-grid">
          <div>
            <div className="r-brand"><Logo /></div>
            <p style={{ marginTop: 22 }}>
              Fixly 247 provides outsourced customer support, virtual receptionist services, and sales solutions that help businesses manage customer relationships and everyday operations.
            </p>
          </div>
          <nav aria-label="Footer links">
            <h3>Explore</h3>
            {NAV_ITEMS.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
          <div>
            <h3>Contact</h3>
            <a className="r-foot-contact-link" href={CONTACT.phoneHref}>
              <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <a className="r-foot-contact-link" href={CONTACT.emailHref}>
              <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{CONTACT.email}</span>
            </a>
            <a className="r-foot-contact-link" href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>{CONTACT.whatsappDisplay}</span>
            </a>
            <h3 style={{ marginTop: 24 }}>Social</h3>
            <SocialLinks hideWhatsApp className="r-foot-socials" />
          </div>
        </div>
        <div className="r-foot-bottom">© {new Date().getFullYear()} Fixly 247. All rights reserved.</div>
      </div>
    </footer>
  );
}
