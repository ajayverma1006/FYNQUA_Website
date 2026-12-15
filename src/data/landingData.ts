export interface ServiceOfferItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "fingerprint" | "transfer" | "smartphone" | "receipt" | "ime" | "pmt" | "pan" | "insurance";
  href: string;
}

export interface OnboardingStep {
  number: string;
  title: string;
  description: string;
  icon: "user" | "wallet" | "store" | "trending";
}

export interface ClarityItem {
  title: string;
  description: string;
  icon: "file" | "checkCircle" | "eye" | "user" | "receipt" | "headset";
}

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "How It Works", to: "/#how-it-works" },
  // { label: "Security", to: "/security" },
  // { label: "Contact", to: "/contact" },
] as const;

export const SERVICE_STRIP_ITEMS = [
  { label: "AEPS", icon: "fingerprint" as const, href: "/services/aeps" },
  { label: "Money Transfer", icon: "transfer" as const, href: "/services/money-transfer" },
  { label: "Mobile Recharge", icon: "smartphone" as const, href: "/services/mobile-recharge" },
  { label: "Bill Payments", icon: "receipt" as const, href: "/services/bill-payments" },
  { label: "Prabhu Money Transfer", icon: "pmt" as const, href: "/services/pmt" },
  { label: "International Money Express", icon: "ime" as const, href: "/services/ime" },
  { label: "PAN Card Application", icon: "pan" as const, href: "/services/pan-card" },
  { label: "Insurance Services", icon: "insurance" as const, href: "/services/insurance-services" },
];

export const SERVICE_NAV_ITEMS = [
  {
    id: "aeps",
    label: "AEPS",
    icon: "fingerprint" as const,
    href: "/services/aeps",
  },
  {
    id: "money-transfer",
    label: "Domestic Money Transfer",
    icon: "transfer" as const,
    href: "/services/money-transfer",
  },
  {
    id: "mobile-recharge",
    label: "Mobile Recharge",
    icon: "smartphone" as const,
    href: "/services/mobile-recharge",
  },
  {
    id: "bill-payments",
    label: "Bill Payments (BBPS)",
    icon: "receipt" as const,
    href: "/services/bill-payments",
  },
  {
    id: "prabhu-money-transfer",
    label: "Prabhu Money Transfer (PMT)",
    icon: "pmt" as const,
    href: "/services/prabhu-money-transfer",
  },
  {
    id: "international-money-express",
    label: "International Money Express (IME)",
    icon: "ime" as const,
    href: "/services/international-money-express",
  },
  {
    id: "pan-card-application",
    label: "PAN Card Application",
    icon: "pan" as const,
    href: "/services/pan-card-application",
  },
  {
    id: "insurance-services",
    label: "Insurance Services",
    icon: "insurance" as const,
    href: "/services/insurance-services",
  },
] as const;

export const SERVICE_OFFER_ITEMS: ServiceOfferItem[] = [
  {
    id: "aeps",
    number: "01",
    title: "AEPS",
    description: "Help customers access Aadhaar-enabled banking services.",
    icon: "fingerprint",
    href: "/services/aeps",
  },
  {
    id: "money-transfer",
    number: "02",
    title: "Money Transfer",
    description: "Help customers transfer funds quickly and securely.",
    icon: "transfer",
    href: "/services/money-transfer",
  },
  {
    id: "mobile-recharge",
    number: "03",
    title: "Mobile Recharge",
    description: "Help customers recharge their mobile connections.",
    icon: "smartphone",
    href: "/services/mobile-recharge",
  },
  {
    id: "bill-payments",
    number: "04",
    title: "Bill Payments",
    description: "Make everyday bill payments easier for your customers.",
    icon: "receipt",
    href: "/services/bill-payments",
  },
  {
    id: "prabhu-money-transfer",
    number: "05",
    title: "Prabhu Money Transfer",
    description: "Help Customers in transactions with Prabhu Money Transfer.",
    icon: "pmt",
    href: "/services/pmt",
  },
  {
    id: "international-money-express",
    number: "06",
    title: "International Money Express",
    description: "Help Customers in transactions with International Money Express.",
    icon: "ime",
    href: "/services/ime",
  },
  {
    id: "pan-card-application",
    number: "07",
    title: "PAN Card Application",
    description: "New PAN card creation for the customers on shop.",
    icon: "pan",
    href: "/services/pan-card",
  },
  {
    id: "insurance-services",
    number: "08",
    title: "Insurance Services",
    description: "Bundle on insurance policy services to benefit customers.",
    icon: "insurance",
    href: "/services/insurance-services",
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    number: "01",
    title: "Register & Verify",
    description: "Complete your registration and required verification.",
    icon: "user",
  },
  {
    number: "02",
    title: "Load Wallet",
    description: "Add the required wallet balance according to the applicable process.",
    icon: "wallet",
  },
  {
    number: "03",
    title: "Serve Customers",
    description: "Offer available financial services to your customers.",
    icon: "store",
  },
  {
    number: "04",
    title: "Earn & Grow",
    description: "Receive applicable commissions from eligible completed transactions.",
    icon: "trending",
  },
];

export const CLARITY_ITEMS: ClarityItem[] = [
  {
    title: "Transaction information",
    description: "See clear transaction details and status information.",
    icon: "file",
  },
  {
    title: "Partner information",
    description: "Understand who delivers each available service.",
    icon: "checkCircle",
  },
  {
    title: "Data privacy",
    description: "Learn how personal information is handled.",
    icon: "eye",
  },
  {
    title: "KYC & verification",
    description: "Know what is required before you get started.",
    icon: "user",
  },
  {
    title: "Fees & charges",
    description: "Find applicable pricing information in one place.",
    icon: "receipt",
  },
  {
    title: "Support & grievance",
    description: "Know where to go when you need assistance.",
    icon: "headset",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "PLATFORM",
    links: [
      { label: "Services", to: "/services" },
      { label: "How It Works", to: "/#how-it-works" },
      // { label: "Security", to: "/security" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      // { label: "About Us", to: "/about" },
      // { label: "Contact", to: "/contact" },
      { label: "Become a Partner", to: "/#possibilities" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { label: "Terms & Conditions", to: "/terms-and-condition" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Refund and Cancellation Policy", to: "/refund-policy" },

      // { label: "Grievance Information", to: "/grievance" },
    ],
  },
] as const;
