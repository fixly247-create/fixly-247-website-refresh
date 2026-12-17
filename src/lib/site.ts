import {
  BadgeCheck,
  CalendarCheck,
  Clock,
  Headset,
  House,
  ListChecks,
  Mail,
  MessageSquareText,
  MessagesSquare,
  PhoneCall,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import clanLogo from "@/assets/clients/client-clan-clear.webp";
import exitRealtyLogo from "@/assets/clients/client-exit-clear.webp";
import installGuysLogo from "@/assets/clients/client-install-clear.webp";
import powerwingLogo from "@/assets/clients/client-powerwing-clear.webp";
import communicaLogo from "@/assets/clients/client-communica-clear.webp";

export const CONTACT = {
  phoneDisplay: "+1 315 300 7069",
  phoneHref: "tel:+13153007069",
  whatsappDisplay: "+1 (516) 554-0655",
  email: "info@fixly247.site",
  emailHref: "mailto:info@fixly247.site",
} as const;

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/15165540655",
  facebook: "https://www.facebook.com/share/1EiHZgT7M9/",
  instagram: "https://www.instagram.com/fixly247?xtok=MXFxczNwZjZteWJvZA==",
} as const;

/** Client logos for the homepage "Our Clients" strip. `shape` balances wide vs. tall marks optically. */
export const CLIENTS: { name: string; src: string; width: number; height: number; shape: "wide" | "tall" }[] = [
  { name: "The Install Guys", src: installGuysLogo, width: 472, height: 316, shape: "tall" },
  { name: "Powerwing", src: powerwingLogo, width: 382, height: 324, shape: "wide" },
  { name: "EXIT Realty Prime", src: exitRealtyLogo, width: 600, height: 340, shape: "tall" },
  { name: "CLAN Group of Companies", src: clanLogo, width: 1370, height: 520, shape: "wide" },
  { name: "Communica", src: communicaLogo, width: 335, height: 264, shape: "tall" },
];

export const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact Us" },
] as const;

export type NavPath = (typeof NAV_ITEMS)[number]["to"];

export type Service = {
  title: string;
  /** One-line summary used on the home page. */
  summary: string;
  description: string;
  icon: LucideIcon;
  points: string[];
  benefit: string;
  cta: string;
};

export const SERVICES: Service[] = [
  {
    title: "Customer Support Outsourcing",
    summary: "your day-to-day customer enquiries, handled remotely on your behalf.",
    description:
      "Our core service. We act as your customer support team, handling day-to-day enquiries so you do not have to.",
    icon: Headset,
    points: [
      "Answering customer questions by email, chat and phone, depending on what you choose",
      "Following your tone of voice and agreed responses",
      "Passing complex or sensitive issues back to you with the details",
      "Follow-ups so enquiries are not left open",
    ],
    benefit: "Your customers get consistent answers and you get your time back.",
    cta: "Request a Quote",
  },
  {
    title: "Call Center & Phone Support",
    summary: "inbound and outbound calls answered and followed up.",
    description:
      "Inbound and outbound call handling for businesses that would rather not manage the phones themselves.",
    icon: PhoneCall,
    points: [
      "Answering inbound calls and taking messages",
      "Returning calls and following up on enquiries",
      "Outbound calls to customers on your behalf",
    ],
    benefit: "Calls get handled even when your team is busy with other work.",
    cta: "Discuss Phone Support",
  },
  {
    title: "Live Chat Support",
    summary: "replies to website visitors while they are still on your site.",
    description: "Real-time replies to visitors on your website.",
    icon: MessagesSquare,
    points: [
      "Answering product, service and general questions",
      "Guiding visitors to the right page or next step",
      "Handing conversations to you when needed",
    ],
    benefit: "Visitors get their questions answered while they are still deciding.",
    cta: "Ask About Live Chat",
  },
  {
    title: "Email Support",
    summary: "customer emails answered clearly and followed up.",
    description: "Professional management of your customer inbox.",
    icon: Mail,
    points: [
      "Reading, sorting and replying to customer emails",
      "Clear written replies in your tone",
      "Follow-up on unresolved messages, including tracking open requests",
    ],
    benefit: "Fewer unanswered emails and a more organised inbox.",
    cta: "Request Email Support",
  },
  {
    title: "Appointment Scheduling",
    summary: "bookings, confirmations and rescheduling handled for you.",
    description: "Booking and managing appointments for your business.",
    icon: CalendarCheck,
    points: [
      "Contacting customers or prospects to arrange appointments",
      "Confirmations and reminders",
      "Rescheduling and cancellations",
    ],
    benefit: "A fuller calendar with less back-and-forth for your team.",
    cta: "Get Scheduling Support",
  },
  {
    title: "Lead Generation & Cold Calling",
    summary: "outbound calls to find and follow up prospects.",
    description: "Outbound calling to reach potential customers for your business.",
    icon: Target,
    points: [
      "Calling prospects from your list or target criteria",
      "Introducing your business using an agreed script",
      "Following up and passing interested leads to you",
    ],
    benefit: "Your sales team spends its time on conversations with interested prospects.",
    cta: "Talk About Lead Generation",
  },
  {
    title: "E-commerce & Shopify Support",
    summary: "order, delivery and returns questions from your store\u2019s customers.",
    description: "Customer support for online stores, including Shopify stores.",
    icon: ShoppingBag,
    points: [
      "Order status and delivery questions",
      "Returns, exchanges and product enquiries",
      "Replies by email or live chat",
    ],
    benefit: "Shoppers get answers quickly and you spend less time in the inbox.",
    cta: "Get Store Support",
  },
  {
    title: "Real Estate Support",
    summary: "enquiries, viewings and lead follow-up for agents and brokers.",
    description: "Remote support for agents and brokers.",
    icon: House,
    points: [
      "Responding to buyer and seller enquiries",
      "Scheduling viewings and appointments",
      "Following up with leads and cold calling",
    ],
    benefit: "Enquiries do not go cold while you are out with clients.",
    cta: "Discuss Real Estate Support",
  },
];

export const REASONS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Flexible arrangements",
    description:
      "Start with one service, such as email support, and add others later. You are not forced into a package that includes things you do not need.",
    icon: SlidersHorizontal,
  },
  {
    title: "Support for growing businesses",
    description:
      "As your enquiries increase, we can take on more of the work. You do not need to recruit and train new staff each time demand rises.",
    icon: TrendingUp,
  },
  {
    title: "Professional customer communication",
    description:
      "Every email, chat and call is handled in a polite, clear tone that reflects your brand.",
    icon: MessageSquareText,
  },
  {
    title: "More time for your business",
    description:
      "Replying to customers, returning calls and chasing follow-ups no longer sit on your to-do list.",
    icon: Clock,
  },
  {
    title: "Enquiries handled more efficiently",
    description:
      "Customer questions are dealt with in an organised way, so fewer fall through the gaps.",
    icon: ListChecks,
  },
  {
    title: "Built around your requirements",
    description:
      "We start by learning how your business works, and we shape the service from there.",
    icon: BadgeCheck,
  },
];

export const STEPS = [
  {
    title: "Contact Fixly 247",
    description: "Send an enquiry through the contact form, or call, message or email us.",
  },
  {
    title: "Discuss your business requirements",
    description:
      "We ask how your customers contact you, what you want handled and what you would rather keep in-house.",
  },
  {
    title: "Identify the right support services",
    description:
      "Based on the conversation, we recommend the services that fit, from a single channel to a combination.",
  },
  {
    title: "Receive a customised quotation",
    description: "You receive a quotation based on the services and scope you need.",
  },
  {
    title: "Discuss onboarding and get started",
    description:
      "If the quotation suits you, we agree how onboarding will work and begin working together.",
  },
];
