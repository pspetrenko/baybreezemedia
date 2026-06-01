/**
 * Single source of truth for site copy and structured data.
 * Editing marketing copy here keeps it out of the component layer,
 * which makes handoff to a non-technical client team much easier.
 */

import type { ComponentType, SVGProps } from "react";
import {
  IconWebDesign,
  IconSeo,
  IconAds,
  IconReputation,
  IconHosting,
  IconGrowth,
} from "@/components/ui/Icons";

export const siteConfig = {
  name: "Bay Breeze Media",
  tagline: "Local Marketing That Consistently Brings You Leads",
  phone: "(941) 555-0142",
  email: "hello@baybreezemedia.com",
  serviceArea: ["Sarasota", "Bradenton", "Lakewood Ranch"],
  established: 2009,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Trusted by 500+ businesses · 15+ years of proven results",
  headline: ["Local Marketing That", "Consistently Brings", "You Leads"],
  body: "We help established businesses in Sarasota, Bradenton, and Lakewood Ranch grow with high-converting websites, SEO, and smarter strategies powered by modern AI.",
  primaryCta: { label: "View Our Work", href: "#work" },
  badges: ["5-Star Rated", "U.S.-Based Team", "No Long-Term Contracts"],
};

export const about = {
  heading: "Built for Local Businesses on the Gulf Coast",
  paragraphs: [
    "Bay Breeze Media helps businesses across Sarasota, Bradenton, and Lakewood Ranch attract better leads and grow with confidence.",
    "We don't believe in one-size-fits-all marketing. Every strategy is tailored to your business, your goals, and how your customers actually search today.",
  ],
  callCard: {
    title: "What to Expect on Your Call",
    items: [
      "Review your current website & lead flow",
      "Identify missed opportunities (SEO, UX, visibility)",
      "Get a clear, actionable plan to increase leads",
    ],
    footnote: "No pressure. Just clarity.",
  },
};

export interface Service {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  featured?: boolean;
}

export const services: { heading: string; sub: string; items: Service[] } = {
  heading: "Everything You Need to Grow Online",
  sub: "Simple, effective marketing built to generate consistent, qualified leads.",
  items: [
    {
      title: "Web Design & Development",
      description:
        "High-converting websites built to turn visitors into real inquiries — not just look good.",
      icon: IconWebDesign,
    },
    {
      title: "Search Engine Optimization",
      description:
        "Show up where it matters — on Google and in modern AI search experiences.",
      icon: IconSeo,
      featured: true,
    },
    {
      title: "Google Ads & Paid Search",
      description:
        "Drive immediate, high-intent traffic with targeted, data-backed campaigns.",
      icon: IconAds,
    },
    {
      title: "Local Visibility & Reputation",
      description:
        "Get found locally and build trust with strong reviews and accurate listings.",
      icon: IconReputation,
    },
    {
      title: "Hosting & Website Support",
      description:
        "Fast, secure, and fully supported — so your site always performs.",
      icon: IconHosting,
    },
    {
      title: "Growth Strategy & Optimization",
      description:
        "We continuously improve what's working to help you scale predictably.",
      icon: IconGrowth,
    },
  ],
};

export const tools = {
  heading: "Smarter Marketing, Backed by Modern Tools",
  paragraphs: [
    "We use today's most advanced tools — including AI — to uncover opportunities, analyze performance, and move faster.",
    "But more importantly, we implement everything for you — so you're not left with a list of ideas you don't have time to execute.",
    "You focus on running your business. We handle the strategy and execution.",
  ],
  resultsTitle: "Local Feel. Proven Results.",
  results: [
    "500+ businesses served",
    "15+ years of experience",
    "U.S.-based, client-focused team",
    "Clear strategy, no guesswork",
    "Built for long-term growth",
  ],
  resultsFootnote:
    "We combine big-picture strategy with hands-on execution — so you actually see results.",
};

export const experience = {
  heading: "Built on Proven Marketing Experience",
  paragraphs: [
    "Bay Breeze Media is backed by a team with over 15 years of experience helping hundreds of businesses grow through digital marketing.",
    "We bring that proven foundation — combined with modern strategy — to businesses here on the Gulf Coast.",
  ],
  bannerTitle: "Trusted by Hundreds of Business Owners",
  stats: [
    { value: "500+", label: "Businesses Served" },
    { value: "Since 2009", label: "Proven Track Record" },
    { value: "Lead-Focused", label: "Strategies That Convert" },
  ],
};

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "They completely transformed our online presence and we started getting calls almost immediately.",
    author: "Marcus Delgado",
    role: "Owner, Coastal Air & Heating · Sarasota",
  },
  {
    quote:
      "Our phone hasn't stopped ringing since the new site launched. Best marketing decision we've made.",
    author: "Priya Anand",
    role: "Founder, Lakewood Ranch Dental Studio",
  },
  {
    quote:
      "Finally a team that explains the strategy in plain English and actually does the work for us.",
    author: "Dana Whitfield",
    role: "GM, Bradenton Roofing Co.",
  },
];

export const process = {
  heading: "Simple Process. Clear Results.",
  steps: [
    {
      step: "Step 1",
      title: "Strategy Call",
      description:
        "We learn about your business, goals, and current challenges.",
    },
    {
      step: "Step 2",
      title: "Plan & Build",
      description:
        "We create and implement a strategy designed to generate leads.",
    },
    {
      step: "Step 3",
      title: "Launch & Grow",
      description: "We refine, optimize, and scale what's working.",
    },
  ],
};

export const finalCta = {
  heading: "Ready to Grow Your Business?",
  sub: "Let's build a strategy that actually drives results — not just traffic.",
  cta: { label: "Contact Us", href: "#contact" },
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Bay Breeze Media. All Rights Reserved.`,
  socials: [
    { label: "Facebook", href: "https://facebook.com", network: "facebook" },
    { label: "Instagram", href: "https://instagram.com", network: "instagram" },
    { label: "Google", href: "https://google.com", network: "google" },
  ] as const,
};
