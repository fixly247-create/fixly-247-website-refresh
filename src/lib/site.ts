import {
  BadgeCheck,
  CalendarCheck,
  Headset,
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
  label: string;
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
    title: "Call Center Services",
    label: "VOICE SUPPORT",
    icon: PhoneCall,
    description: "Give every caller a professional, personalized experience with inbound and outbound call handling tailored to your business.",
    points: [
      "Inbound Call Handling",
      "Outbound Calling",
      "Customer Service & Inquiries",
      "Complaint Handling & Resolution",
      "Order & Booking Assistance",
      "Customer Retention Support",
      "Callback Management",
      "Customer Satisfaction Surveys"
    ],
    cta: "Request a Proposal",
  },
  {
    title: "Live Chat Support",
    label: "REAL-TIME ENGAGEMENT",
    icon: MessagesSquare,
    description: "Connect with website visitors in real time, answer their questions, and turn everyday conversations into opportunities for sales and customer loyalty.",
    points: [
      "Website Live Chat Management",
      "Product & Service Inquiries",
      "Pre-Sales Assistance",
      "Lead Capture & Qualification",
      "Shopping Cart Assistance",
      "Real-Time Issue Resolution",
      "Post-Purchase Support",
      "Chat Escalation & Follow-Ups"
    ],
    cta: "Request a Proposal",
  },
  {
    title: "Email & Ticket Support",
    label: "INBOX MANAGEMENT",
    icon: Mail,
    description: "Keep your inbox organized and your customers informed with accurate, thoughtful responses that reflect your brand's voice.",
    points: [
      "Customer Email Management",
      "Support Ticket Management",
      "Ticket Prioritization & Routing",
      "Billing & Payment Inquiries",
      "Complaint Handling",
      "Refund & Cancellation Requests",
      "Issue Escalation",
      "Resolution Tracking & Follow-Ups"
    ],
    cta: "Request a Proposal",
  },
  {
    title: "E-commerce Customer Support",
    label: "ONLINE RETAIL SUPPORT",
    icon: ShoppingBag,
    description: "Create a smoother shopping experience at every stage, from the first product inquiry to delivery, returns, and repeat purchases.",
    points: [
      "Product Information & Recommendations",
      "Order Processing & Management",
      "Order Tracking & Delivery Updates",
      "Returns & Exchanges",
      "Refund & Cancellation Assistance",
      "Shipping & Delivery Issue Resolution",
      "Subscription Management",
      "Post-Purchase Customer Care"
    ],
    cta: "Request a Proposal",
  },
  {
    title: "Virtual Receptionist Services",
    label: "FRONT DESK SUPPORT",
    icon: CalendarCheck,
    description: "Give your business a professional first impression with a remote receptionist who answers calls, manages appointments, and keeps your day organized.",
    points: [
      "Business Call Answering",
      "Personalized Caller Greetings",
      "Call Screening & Forwarding",
      "Appointment Scheduling",
      "Calendar Management",
      "Message Taking & Delivery",
      "Appointment Confirmations & Reminders",
      "New Client Intake"
    ],
    cta: "Request a Proposal",
  },
  {
    title: "Sales & Lead Generation",
    label: "BUSINESS DEVELOPMENT",
    icon: Target,
    description: "Build a stronger sales pipeline with targeted outreach, qualified leads, and consistent follow-ups that help your sales team focus on closing deals.",
    points: [
      "B2B & B2C Lead Generation",
      "Cold Calling & Prospecting",
      "Lead Qualification",
      "Appointment Setting",
      "Sales Follow-Ups",
      "Lead Nurturing",
      "CRM Data Management",
      "Customer Reactivation Campaigns"
    ],
    cta: "Request a Proposal",
  },
].map(service => ({ ...service, summary: service.description, benefit: service.description }));

export const REASONS = [
  { title: "Your Brand Comes First", description: "We adopt your communication style, follow your policies, and represent your business according to your standards.", icon: MessageSquareText },
  { title: "Flexible Support", description: "Choose the services and coverage that fit your current needs, with room to expand as your business grows.", icon: SlidersHorizontal },
  { title: "Human-Centered Service", description: "Real people bring empathy, understanding, and sound judgment to the conversations that matter.", icon: Headset },
  { title: "Transparent Communication", description: "We establish clear responsibilities, reporting expectations, and escalation procedures from the beginning.", icon: ListChecks },
  { title: "Technology That Helps", description: "AI-assisted tools and automation help simplify repetitive tasks and keep customer information organized where appropriate.", icon: BadgeCheck },
  { title: "Cost-Conscious Solutions", description: "Build a support structure around your workload and budget while managing the overhead associated with internal staffing.", icon: TrendingUp },
];

export const STEPS = [
  { title: "Start a Conversation", description: "Tell us about your business, your customers, and the challenges you're looking to solve." },
  { title: "Define Your Requirements", description: "We identify your preferred communication channels, workload, coverage hours, and service expectations." },
  { title: "Build Your Support Plan", description: "We recommend a combination of services and resources tailored to your business objectives." },
  { title: "Review Your Proposal", description: "Receive a customized quotation outlining responsibilities, deliverables, and pricing." },
  { title: "Onboard & Launch", description: "We learn your systems, prepare your representatives, and start supporting your business." },
];
