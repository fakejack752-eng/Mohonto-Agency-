export interface AgencyConfig {
  agencyName: string;
  tagline: string;
  founderName: string;
  founderTitle: string;
  primaryVertical: string;
  secondaryVerticals: string[];
  serviceArea: string;
  coreOfferName: string;
  startingPrice: string;
  phone: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface RevenueAuditFormData {
  firstName: string;
  lastName: string;
  businessName: string;
  websiteUrl: string;
  leadVolume: '<50' | '50-150' | '150+';
  frustration: string;
  phone: string;
  email: string;
  niche: string;
  avgTicketValue: number;
}

export interface AuditReportResult {
  estimatedMonthlyLeak: string;
  projectedAnnualRecovery: string;
  executiveSummary: string;
  revenueLeaksDetected: { title: string; description: string }[];
  customStackRecommendations: { module: string; action: string }[];
  expectedROI: string;
}

export type PageSection = 'home' | 'services' | 'industries' | 'demo' | 'pitchdeck' | 'contact';
