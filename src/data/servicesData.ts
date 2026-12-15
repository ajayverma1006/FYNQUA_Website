export type ServiceSlug =
  | "aeps"
  | "money-transfer"
  | "mobile-recharge"
  | "bill-payments"
  | "prabhu-money-transfer"
  | "international-money-express"
  | "pan-card-application"
  | "insurance-services";

export interface ServiceHighlightTab {
  id: string;
  label: string;
  description: string;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceDetailData {
  slug: ServiceSlug;
  tabLabel: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  storyTitle: string;
  storyImage: string;
  storyImageAlt: string;
  storyLayout: "highlights" | "narrative";
  highlights?: ServiceHighlightTab[];
  narrativeText?: string;
  stepsEyebrow: string;
  stepsHeading: string;
  steps: ServiceStep[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaDisclaimer: string;
}

export const SERVICES_DETAIL_LIST: ServiceDetailData[] = [
  {
    slug: "aeps",
    tabLabel: "AEPS",
    eyebrow: "Aadhaar Enabled Payment Services (AEPS)",
    heroTitle: "Offer AEPS at your shop",
    heroDescription:
      "Help customers withdraw cash or check the balance of an Aadhaar-linked bank account at your counter. No ATM card needed.",
    heroImage: "/images/services/aeps_main.jpg",
    heroImageAlt: "Customer verifying fingerprint at a neighborhood Fynqua shop",
    storyTitle: "Give customers a local option for banking",
    storyImage: "/images/services/aeps_sub.png ",
    storyImageAlt: "Customer checking his Aadhaar card and mobile phone",
    storyLayout: "highlights",
    highlights: [
      {
        id: "cash-withdrawal",
        label: "Cash Withdrawal",
        description:
          "Add cash withdrawals and balance checks to the services you already offer. Customers who would otherwise travel to a bank or ATM have a reason to visit your shop for everyday banking.",
      },
      {
        id: "balance-check",
        label: "Balance Check",
        description:
          "Confirm your available bank balance in seconds right at your neighborhood Fynqua counter. Simply share your Aadhaar number and bank name, verify with your fingerprint, and review your updated balance immediately.",
      },
      {
        id: "helping-hand",
        label: "A Helping Hand",
        description:
          "No smartphone, debit card, or ATM PIN required. Your local shopkeeper walks you through every step clearly in your own neighborhood so essential banking stays simple, transparent, and accessible.",
      },
    ],
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to serve AEPS customers",
    steps: [
      {
        number: "01",
        title: "Collect the details",
        description:
          "Ask for the customer’s Aadhaar number, bank name and the service they need.",
      },
      {
        number: "02",
        title: "Confirm and verify",
        description:
          "Confirm the request and any withdrawal amount. Ask the customer to scan their fingerprint.",
      },
      {
        number: "03",
        title: "Complete the request",
        description:
          "Check for success before handing out cash. Share the result and give the customer a receipt.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Get your shop ready for AEPS.",
    ctaDescription:
      "Own a shop? Register with Fynqua to offer available services. Complete the required checks before you start.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "money-transfer",
    tabLabel: "Money Transfer",
    eyebrow: "Domestic Money Transfer (DMT)",
    heroTitle: "Offer DMT at your shop",
    heroDescription:
      "Help customers send money to a bank account in India. Check the recipient’s details with the sender before confirming the transfer.",
    heroImage: "/images/services/money_transfer_main.jpg",
    heroImageAlt: "Person preparing a bank transfer with phone and receipts at a counter",
    storyTitle: "Give families a local place to send money",
    storyImage: "/images/services/money_transfer_sub.png",
    storyImageAlt: "Smiling customer staying connected with family through money transfer",
    storyLayout: "narrative",
    narrativeText:
      "Customers who regularly send money to their families have another reason to visit your shop and rely on your services. By offering money transfer facilities, you can make these essential transactions more convenient for them. Help customers enter the correct beneficiary details and verify bank information before proceeding. Once the transaction is completed, provide a receipt for their records. This gives customers a clear reference for every transfer. If they return with questions or need assistance, the receipt helps you review the transaction details. Over time, reliable service and proper transaction records can help build customer confidence. It also creates an opportunity to strengthen relationships and encourage repeat visits to your shop.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to process a transfer",
    steps: [
      {
        number: "01",
        title: "Collect the bank details",
        description:
          "Ask for the recipient’s name, account number and IFSC code, plus the sender’s mobile number.",
      },
      {
        number: "02",
        title: "Verify before sending",
        description:
          "Check the receiver's details, transfer amount and charges. Complete any required verification.",
      },
      {
        number: "03",
        title: "Submit and share proof",
        description:
          "Collect payment and submit the transfer. Check the status and give the sender the receipt.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Add money transfers to your counter.",
    ctaDescription:
      "Register with Fynqua and complete the required checks before offering domestic money transfers.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "mobile-recharge",
    tabLabel: "Mobile Recharge",
    eyebrow: "Mobile Recharge",
    heroTitle: "Offer mobile recharge at your shop",
    heroDescription: "Help customers choose a prepaid plan for calls, data or both, and recharge their number at your counter." ,
    heroImage: "/images/services/mobile_recharge.jpeg",
    heroImageAlt: "Mobile recharge and receipt confirmation at a neighborhood shop",
    storyTitle: "Give customers a reason to come back",
    storyImage: "/images/services/mobile_recharge_sub.jpeg",
    storyImageAlt: "Smiling customer staying connected with easy mobile recharge",
    storyLayout: "narrative",
    narrativeText:
      "Prepaid mobile plans come with a fixed validity period, which means customers need to recharge regularly to keep enjoying uninterrupted services. This creates an opportunity for retailers to build repeat customer relationships and encourage regular visits to their shops. You can help customers choose the right recharge plan based on their needs and budget. Explain the available plans, pricing, data benefits and validity period before they make a payment. This is especially helpful for customers who are not comfortable recharging online or prefer personal assistance.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to recharge a mobile",
    steps: [
      {
        number: "01",
        title: "Check the mobile number",
        description:
          "Ask for the customer’s mobile number and operator. Read the number back to catch errors.",
      },
      {
        number: "02",
        title: "Confirm the plan",
        description:
          "Show the available plans. Confirm the selected plan’s price, benefits and validity.",
      },
      {
        number: "03",
        title: "Recharge and confirm",
        description:
          "Collect payment, submit the recharge and share the confirmation once it succeeds.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Start offering prepaid recharge.",
    ctaDescription:
      "Register with Fynqua and complete the required checks to add mobile recharge at your counter.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "bill-payments",
    tabLabel: "Bill Payments",
    eyebrow: "Bharat Bill Payment System (BBPS)",
    heroTitle: "Offer bill payments at your shop",
    heroDescription:
      "Help customers pay supported electricity, water, gas and other household bills at your counter through BBPS.",
    heroImage: "/images/services/BBPS_services.jpg",
    heroImageAlt: "Hands holding a smartphone and household utility bills at a shop counter",
    storyTitle: "Give customers one stop for recurring bills",
    storyImage: "/images/services/BBPS_services_sub.jpg",
    storyImageAlt: "Smiling customer after completing everyday bill payments",
    storyLayout: "narrative",
    narrativeText:
      "Household bills are a regular part of every customer's monthly expenses. By offering bill payment services from multiple providers at your counter, you make it easier for customers to manage their payments in one convenient place. Instead of visiting different locations for different bills, they can rely on your shop for multiple payment needs. You can help them check bill amounts, complete payments and share receipts for their records. This convenience gives customers another reason to visit your shop regularly and helps build long-term relationships.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to process a bill payment",
    steps: [
      {
        number: "01",
        title: "Find the bill",
        description:
          `Check that the provider is supported. Use the customer's latest bill or account number to find it.`,
      },
      {
        number: "02",
        title: "Check the amount",
        description:
          "Review the customer name, amount due and any charges together before taking payment.",
      },
      {
        number: "03",
        title: "Pay and keep proof",
        description:
          "Pay after checking the details. Take the receipt and check that the status is successful.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Bring Bill Payment Service to your neighborhood.",
    ctaDescription:
      "Own a shop? Register with Fynqua to offer available services. Complete the required checks before you start.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "prabhu-money-transfer",
    tabLabel: "Prabhu Money Transfer",
    eyebrow: "Prabhu Money Transfer (PMT)",
    heroTitle: "Offer Prabhu Money Transfer at your shop",
    heroDescription:
      "Help customers with supported PMT transactions. Check the required details and explain any fees before you proceed.",
    heroImage: "/images/services/PMT_transfer_1.jpg",
    heroImageAlt: "Hands holding a smartphone and household utility bills at a shop counter",
    storyTitle: "Give customers another way to transfer money",
    storyImage: "/images/services/PMT_transfer_2.jpg",
    storyImageAlt: "Smiling customer after completing everyday bill payments",
    storyLayout: "narrative",
    narrativeText:
      "Adding Prabhu Money Transfer (PMT) to your shop allows you to attract customers who need a convenient and reliable way to send money to their loved ones. It gives existing customers another reason to visit your shop while helping you build stronger relationships with your local community. Before processing a transaction, carefully verify the sender's and recipient's details to ensure accuracy. Once the transfer is completed, share the transaction reference number with the customer for their records. This reference also makes it easier to track the transaction and assist customers if they have any questions or need follow-up support.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to handle a PMT transaction",
    steps: [
      {
        number: "01",
        title: "Check the requirements",
        description:
         "Confirm that the transaction is supported. Ask for the required ID and transaction details."},
      {
        number: "02",
        title: "Review with the customer",
        description:
"Verify names, the amount and any charges. Resolve any mismatch before proceeding."      },
      {
        number: "03",
        title: "Confirm and share proof",
        description:
"Check the transaction status and give the customer the receipt or reference."      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Add PMT to your shop’s services.",
    ctaDescription:"Register with Fynqua and ask what checks your shop must complete to offer PMT.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "international-money-express",
    tabLabel: "International Money Transfer",
    eyebrow: "International Money Express (IME)",
    heroTitle: "Offer IME services at your shop",
    heroDescription:
      "Help customers collect eligible International Money Express transfers from abroad. Check the reference and recipient details before paying out.",
    heroImage: "/images/services/IME_transfer_1.jpg",
    heroImageAlt: "Hands holding a smartphone and household utility bills at a shop counter",
    storyTitle: "Become a local stop for IME payouts",
    storyImage: "/images/services/IME_transfer_2.jpg",
    storyImageAlt: "Smiling customer after completing everyday bill payments",
    storyLayout: "narrative",
    narrativeText:`Give customers a convenient and reliable local location to collect supported IME (International Money Express) transfers without having to navigate complicated collection processes. This service helps make receiving money easier by providing a local point where recipients can complete the payout process and access their transferred funds. \n
    To ensure a smooth and secure collection experience, the recipient's identity should be carefully matched with the transfer details before processing the payout. Verifying the payout amount and relevant transaction information helps minimise errors, avoid discrepancies and make transaction tracking.`,
stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to handle a PMT transaction",
    steps: [
      {
        number: "01",
        title: "Check the transfer",
        description:
          `Confirm the payout is supported. Ask for the transfer reference and the required ID.`,
      },
      {
        number: "02",
        title: "Verify the recipient",
        description:
          "Match the recipient’s name to their ID and check the payout amount. Stop if details don’t match.",
      },
      {
        number: "03",
        title: "Pay out and confirm",
        description:
          "Once cleared, pay the verified amount and give the customer any available confirmation.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Get set up to offer IME payouts.",
    ctaDescription:
      "Register with Fynqua and ask what approval you need before offering IME payouts at your shop.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "pan-card-application",
    tabLabel: "PAN Card Application",
    eyebrow: "PAN Card Application Service",
    heroTitle: "Help customers apply for a PAN card",
    heroDescription:
      "Offer in-person help with new Permanent Account Number (PAN) applications, from checking documents to sharing the application reference.",
    heroImage: "/images/services/PAN_card_1.jpg",
    heroImageAlt: "Hands holding a smartphone and household utility bills at a shop counter",
    storyTitle: "Add a document service customers can use locally",
    storyImage: "/images/services/PAN_card_2.jpg",
    storyImageAlt: "Smiling customer after completing everyday bill payments",
    storyLayout: "narrative",
    narrativeText:"Give customers a convenient place to get assistance with important forms, applications, and documentation. Help them review the required details, verify that the information is complete, and identify any missing or incorrect entries before submission. Once the process is complete, share an acknowledgement or reference number so they can easily track their application and know how to follow up. This way, you make the process simpler, reduce avoidable errors, and build trust by offering reliable support right from your shop.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to help with a PAN application",
    steps: [
      {
        number: "01",
        title: "Check the documents",
        description:
          `Check accepted proof of identity, address and date of birth. Ask whether the customer already has a PAN.`,
      },
      {
        number: "02",
        title: "Review before submitting",
        description:
          "Match the form details to the documents. Explain any fee before the customer confirms.",
      },
      {
        number: "03",
        title: "Share the reference",
        description:
          "After submission, give the customer the acknowledgment and explain how to check the status.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Add PAN application help to your shop.",
    ctaDescription:
      "Register with Fynqua and ask how to get set up to assist customers with PAN applications.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
  {
    slug: "insurance-services",
    tabLabel: "Insurance Services",
    eyebrow: "Insurance Services",
    heroTitle: "Offer insurance at your shop",
    heroDescription:
      "Help customers understand available policies, what they cost and what they cover. Offer only the services your shop is approved to provide.",
    heroImage: "/images/services/Insurance_policies_1.jpg",
    heroImageAlt: "Hands holding a smartphone and household utility bills at a shop counter",
    storyTitle: "Make your shop a local stop for insurance",
    storyImage: "/images/services/Insurance_policies_2.jpg",
    storyImageAlt: "Smiling customer after completing everyday bill payments",
    storyLayout: "narrative",
    narrativeText:
      "Insurance gives customers another reason to come to your shop. Explaining costs, limits and exclusions in plain language helps them make an informed choice. Sharing the insurer’s contact details also shows them where to go for claims or policy questions.",
    stepsEyebrow: "HOW IT WORKS",
    stepsHeading: "How to help with insurance",
    steps: [
      {
        number: "01",
        title: "Ask what they need",
        description:
          `Find out what the customer wants to cover. Show only the policies you’re approved to offer.`,
      },
      {
        number: "02",
        title: "Explain the terms",
        description:
          "Review the premium, coverage, exclusions and claims process before the customer decides.",
      },
      {
        number: "03",
        title: "Share the policy details",
        description:
          "Once issued, give the customer the policy, payment confirmation and insurer’s contact details.",
      },
    ],
    ctaEyebrow: "FOR SHOP OWNERS",
    ctaHeading: "Get ready to offer insurance at your shop.",
    ctaDescription:
      "Register with Fynqua and confirm what approvals you need before offering insurance at your shop.",
    ctaButtonText: "Become a Fynqua retailer",
    ctaDisclaimer:
      "Available services and earnings depend on approval and applicable terms.",
  },
];
