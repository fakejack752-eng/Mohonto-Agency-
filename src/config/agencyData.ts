import { AgencyConfig } from '../types';

export const defaultAgencyConfig: AgencyConfig = {
  agencyName: "Mohonto Agency",
  tagline: "Stop Losing Leads. Start Automating Growth.",
  founderName: "Alex Mohonto",
  founderTitle: "AI Business Systems Strategist",
  primaryVertical: "Medical Spas & Aesthetic Practices",
  secondaryVerticals: ["Real Estate Teams", "Dental Practices", "High-End Home Services"],
  serviceArea: "California & Nationwide Local Businesses",
  coreOfferName: "Turnkey AI Business Operating System",
  startingPrice: "$297/mo",
  phone: "(310) 555-0199",
  email: "alex@mohontoagency.com"
};

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  setupFee: string;
  monthlyFee: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export const pricingTiersData: PricingTier[] = [
  {
    id: "starter",
    name: "AI Business Starter",
    setupFee: "$2,500",
    monthlyFee: "$297/mo",
    features: [
      "4-5 Page High-Converting AI Website",
      "Unified CRM Setup & Dispatch Central",
      "24/7 Web AI Chatbot Widget",
      "Automated Review Engine (Google Reviews)",
      "Instant Missed-Call Text Back"
    ],
    ctaText: "Get Starter System"
  },
  {
    id: "growth",
    name: "AI Business Growth",
    badge: "MOST POPULAR",
    popular: true,
    setupFee: "$5,000",
    monthlyFee: "$597/mo",
    features: [
      "Everything in Starter",
      "Speed-to-Lead Automation (<60s Response)",
      "Automated Database Reactivation Engine",
      "Multi-Channel Lead Qualification",
      "Priority Optimization & Strategy Support"
    ],
    ctaText: "Deploy Growth Stack"
  },
  {
    id: "pro",
    name: "AI Business Pro",
    badge: "24/7 VOICE RECEPTIONIST",
    setupFee: "$8,500",
    monthlyFee: "$997/mo",
    features: [
      "Everything in Growth",
      "24/7 Inbound AI Voice Receptionist (<2s Answer)",
      "Live Emergency Triage & Custom Brand Voice",
      "Direct Calendar Slot Locking",
      "Automated CRM Call Summary Logging (<30 Words)"
    ],
    ctaText: "Launch Pro Voice System"
  },
  {
    id: "elite",
    name: "AI Business Elite",
    badge: "ENTERPRISE",
    setupFee: "From $15,000",
    monthlyFee: "$1,500–$2,500+/mo",
    features: [
      "Custom Multi-Agent Architecture",
      "Dedicated API Integrations (PMS/EHR/Custom)",
      "Multi-Location & Franchise Setup",
      "White-Glove VIP Support & Custom SLAs",
      "Dedicated AI Strategist & Technical Ops Team"
    ],
    ctaText: "Inquire for Elite Setup"
  }
];

export const serviceModules = [
  {
    id: "voice",
    number: "01",
    name: "24/7 AI Voice Receptionist",
    subtitle: "Inbound Call Answering & Emergency Triage",
    iconName: "PhoneCall",
    pain: "62% of calls go unanswered after hours or during peak front-desk rush hours.",
    solutionBullets: [
      "Answers inbound phone calls in <2 seconds with natural human-like voice conversation.",
      "Handles emergency triage, answers service questions, and locks in calendar appointments live.",
      "Automatically writes concise CRM call summaries (<30 words) with zero manual entry."
    ],
    outcome: "Eliminates phone downtime, captures 100% of calls, and recovers lost bookings."
  },
  {
    id: "chat-sms",
    number: "02",
    name: "Web AI Chatbot & Instant SMS Response",
    subtitle: "Speed-to-Lead Engine (<60s Response)",
    iconName: "MessageSquareCode",
    pain: "Speed-to-lead drops by 80% if response time exceeds 5 minutes.",
    solutionBullets: [
      "Engages web traffic instantly with intelligent 24/7 interactive chat.",
      "Triggers automated text-back to missed calls and lead forms in under 60 seconds.",
      "Qualifies prospects and smoothly converts visitors into booked appointments."
    ],
    outcome: "Boosts conversion rates by 40% with immediate, relentless speed-to-lead."
  },
  {
    id: "database-review",
    number: "03",
    name: "Database Reactivation & Review Engine",
    subtitle: "Unlocking Dormant Revenue & 5-Star Reviews",
    iconName: "Star",
    pain: "Past lead databases sit cold while happy clients forget to leave reviews.",
    solutionBullets: [
      "Re-engages dormant client databases with personalized VIP re-booking offers.",
      "Triggers automated 5-star Google review campaigns immediately post-service.",
      "Filters negative feedback internally for manager resolution before public posting."
    ],
    outcome: "Generates $4,000–$12,000 in dormant pipeline revenue & scales 5-star Google reviews."
  },
  {
    id: "crm-automation",
    number: "04",
    name: "CRM & Sales Workflow Automation",
    subtitle: "Unified Central Command & Dispatch",
    iconName: "Layers",
    pain: "Leads get scattered across email, paper notes, and disconnected software tools.",
    solutionBullets: [
      "Centralizes all lead data, incoming calls, SMS, and web chats into one clear command board.",
      "Automates appointment reminders, deposit requests, and staff dispatch notifications.",
      "Provides real-time visibility into lost revenue recovery and appointment analytics."
    ],
    outcome: "Complete operational clarity with 10–14 day done-for-you technical setup."
  }
];

export const industryData = {
  medspa: {
    title: "Medical Spas & Aesthetic Practices",
    tagline: "Turnkey AI Operations for High-End Aesthetic Clinics",
    heroHighlight: "Your Botox, Filler, & HydraFacial inquiries shouldn't go to voicemail at 5 PM.",
    workflows: [
      {
        name: "Botox & Filler Recall Sequence",
        desc: "Tracks 90-day neurotoxin expiration dates and sends gentle personalized SMS reminders to re-book."
      },
      {
        name: "Pre-Treatment Consultation FAQ",
        desc: "Answers complex questions regarding downtime, contraindications, and pricing instantly."
      },
      {
        name: "Bilingual Front Desk Voice & SMS",
        desc: "Engages Spanish and English speaking patients seamlessly, qualifying deposit-backed consults."
      }
    ],
    caseStudy: {
      problem: "A Newport Beach Med Spa was losing 35% of weekend calls to voicemail and had high no-show rates.",
      solution: "Deployed 24/7 AI Voice Receptionist with missed-call instant text-back and deposit-linked booking.",
      result: "Recovered 17 missed appointments and generated $4,200 in re-booked revenue in the first 30 days."
    }
  },
  realestate: {
    title: "Real Estate Teams & Brokers",
    tagline: "Instant Lead ISA for High-Velocity Property Teams",
    heroHighlight: "Zillow and Meta leads go cold in 5 minutes. Our AI engages them in 47 seconds.",
    workflows: [
      {
        name: "Speed-to-Lead Instant SMS/Call",
        desc: "Triggers outreach in <47s, qualifying buyer timeframe, pre-approval status, and desired zip codes."
      },
      {
        name: "Automated Listing Appointment Booking",
        desc: "Directly syncs with agent calendars to lock in home valuation & buyer consultation meetings."
      },
      {
        name: "Database Re-Activation",
        desc: "Nurtures cold past leads with market updates and price reduction notifications."
      }
    ],
    caseStudy: {
      problem: "A Pasadena Real Estate Group spent $4,500/mo on leads, but agents took 3+ hours to follow up.",
      solution: "Implemented 24/7 AI ISA with automated pre-approval verification and calendar booking.",
      result: "3x increase in qualified listing appointments in 45 days with zero additional ad spend."
    }
  },
  dental: {
    title: "Dental Practices & Specialists",
    tagline: "Always-On Patient Acquisition & Hygiene Recall",
    heroHighlight: "Fill empty hygiene chairs and capture emergency weekend dental inquiries.",
    workflows: [
      {
        name: "Emergency Triage Voice/Text",
        desc: "Captures weekend toothache and cosmetic emergency inquiries immediately with photo intake links."
      },
      {
        name: "Hygiene & Cleanings Recall",
        desc: "Scans PMS records for automated 6-month cleaning reminders via SMS with one-click scheduling."
      },
      {
        name: "Insurance & Financing Concierge",
        desc: "Answers common PPO insurance, Invisalign financing, and payment plan questions automatically."
      }
    ],
    caseStudy: {
      problem: "An Irvine Dental Practice was struggling with front desk phone burnout during peak morning rush.",
      solution: "Integrated AI Voice Concierge for appointment confirmations and hygiene recall text-back.",
      result: "Reduced front desk call burden by 40% while filling 22 empty hygiene slots in month one."
    }
  }
};

