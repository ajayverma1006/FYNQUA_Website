import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ===================== SIDEBAR MENU ===================== */
type SubItem = { label: string; id: string };
type MenuItem = {
  label: string;
  id?: string;
  children?: SubItem[];
  // "chevron" = dropdown (down arrow), "arrow" = right arrow link, "plain" = simple link
  type: "chevron" | "arrow" | "plain";
};

const MENU: MenuItem[] = [
  { label: "Overview", id: "overview", type: "chevron" },
  {
    label: "Information we Collect",
    type: "chevron",
    children: [
      { label: "Personal and Identification Information", id: "personal-identification" },
      { label: "Account and Registration Information", id: "account-registration" },
      { label: "Financial and Transaction Information", id: "financial-transaction" },
      { label: "Aadhaar and Verification Information", id: "aadhaar-verification" },
      { label: "Device and Technical Information", id: "device-technical" },
    ],
  },
  {
    label: "How we Use Your Information",
    type: "chevron",
    children: [
      { label: "To Provide and Manage Our Services", id: "use-provide-services" },
      { label: "To Process Financial Transactions", id: "use-process-transactions" },
      { label: "To Verify Your Identity", id: "use-verify-identity" },
      { label: "To Maintain Security and Prevent Fraud", id: "use-security-fraud" },
      { label: "To Communicate with You", id: "use-communicate" },
      { label: "To Improve Our Platform", id: "use-improve-platform" },
      { label: "To Comply With Legal Requirements", id: "use-legal-requirements" },
    ],
  },
  {
    label: "How we Share Your Information",
    type: "chevron",
    children: [
      { label: "Banking and Financial Institutions", id: "share-banking" },
      { label: "Payment and Technology Partners", id: "share-partners" },
      { label: "Service Providers", id: "share-service-providers" },
      { label: "Government and Regulatory Authorities", id: "share-government" },
      { label: "Business Transfers", id: "share-business-transfers" },
      { label: "With Your Consent", id: "share-consent" },
    ],
  },
  {
    label: "Data Storage and Retention",
    type: "chevron",
    children: [
      { label: "Where we Store Your Information", id: "where-we-store" },
      { label: "How Long we Retain Your Information", id: "how-long-we-retain" },
      { label: "International Data Transfers", id: "international-transfers" },
    ],
  },
  {
    label: "How we Protect Your Information",
    type: "chevron",
    children: [
      { label: "Security Measures", id: "security-measures" },
      { label: "User Responsibilities", id: "user-responsibilities" },
      { label: "Limitations of Security", id: "limitations-of-security" },
    ],
  },
  {
    label: "Your Privacy Rights and Choices",
    type: "chevron",
    children: [
      { label: "Right to Access", id: "right-access" },
      { label: "Right to Correction", id: "right-correction" },
      { label: "Right to Erasure", id: "right-erasure" },
      { label: "Right to Withdraw Consent", id: "right-withdraw-consent" },
      { label: "Right to Raise a Grievance", id: "right-grievance" },
      { label: "How to Exercise Your Rights", id: "how-to-exercise-rights" },
    ],
  },
  {
    label: "Contact & Support",
    type: "chevron",
    children: [{ label: "Contact Us", id: "contact-us" }],
  },
];

const ChevronDown: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const ArrowRight: React.FC = () => (
  <svg
    className="h-3 w-3"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/* ===================== RIGHT PANEL HELPERS ===================== */
type Theme = "blue" | "purple" | "teal";

const THEMES: Record<Theme, string> = {
  blue: "bg-gradient-to-r from-[#0a3a8f] to-[#0b7ad9]",
  purple: "bg-gradient-to-r from-[#5b3a8c] to-[#a97de0]",
  teal: "bg-gradient-to-r from-[#0b6b6b] to-[#00d4c0]",
};
const HOVER_TXT: Record<Theme, string> = {
  blue: "hover:text-[#0b7ad9]",
  purple: "hover:text-[#a97de0]",
  teal: "hover:text-[#00b8a6]",
};
const THEME_ORDER: Theme[] = ["blue", "purple", "teal"];

// Gradient banner (sticky) + section content
const Section: React.FC<{
  id?: string;
  theme: Theme;
  subtitle: string;
  heading?: string;
  children: React.ReactNode;
}> = ({ id, theme, subtitle, heading, children }) => (
  <section id={id} className="scroll-mt-0">
    <div className={`${THEMES[theme]} sticky top-[72px] z-10 px-8 py-6 text-white`}>
      <h2 className="text-[30px] font-semibold leading-tight">Privacy Policy</h2>
      <p className="mt-1 text-[20px] opacity-90">{subtitle}</p>
    </div>
    <div className="px-8 py-6">
      {heading && <h3 className="mb-4 text-[22px] font-medium text-gray-800">{heading}</h3>}
      {children}
    </div>
  </section>
);

// Sidebar sub-item target
const SubSection: React.FC<{
  id?: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, title, children }) => (
  <div id={id} className="mb-6 scroll-mt-32">
    <h4 className="mb-2 text-[22x] font-medium text-gray-800">{title}</h4>
    <div className="space-y-3 text-[16px] leading-5 text-gray-600">{children}</div>
  </div>
);

const P: React.FC<{ children: React.ReactNode; caps?: boolean }> = ({ children, caps }) => (
  <p className={caps ? "uppercase" : ""}>{children}</p>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list-disc space-y-2 pl-5">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

/* ===================== PAGE ===================== */
export const PrivacyPolicy: React.FC = () => {
  // all dropdowns open by default (same as the design)
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(
    Object.fromEntries(MENU.filter((m) => m.type === "chevron").map((m) => [m.label, true]))
  );

  const toggle = (label: string) =>
    setOpenMap((prev) => ({ ...prev, [label]: !prev[label] }));

  return (
    <div className="flex min-h-screen bg-white scroll-smooth">
      {/* ============ LEFT SIDEBAR ============ */}
      <aside className="sticky top-0 h-screen w-[260px] shrink-0 overflow-y-auto border-r border-gray-200 bg-[#f4f6fa]">
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-5 text-[15px] text-gray-500 hover:text-gray-700"
        >
          <svg
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Homepage
        </Link>

        <nav className="text-[15px] text-gray-500">
          {/* {MENU.map((item) => { */}
          {MENU.map((item, index) => {
            const hoverBg = HOVER_TXT[THEME_ORDER[index % 3]];
            if (item.type === "chevron") {
              const isOpen = !!openMap[item.label];
              // const isActive = item.label === "Overview";
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => toggle(item.label)}
                    // className={`flex w-full items-center justify-between px-6 py-3 text-left ${
                    //   isActive ? "font-medium text-[#0b6fd6]" : "hover:text-gray-700"
                    // }`}
                    className={`flex w-full items-center justify-between px-6 py-3 text-left transition-colors focus:outline-none ${hoverBg}`}
                  >

                    <span>{item.label}</span>
                    <ChevronDown open={isOpen} />
                  </button>

                  {isOpen &&
                    item.children?.map((sub) => (
                      <a
                        key={sub.id}
                        href={`#${sub.id}`}
                        // className="block px-6 py-3 hover:text-gray-700"
                        className={`block px-6 py-3 transition-colors ${hoverBg}`}
                      >
                        {sub.label}
                      </a>
                    ))}
                </div>
              );
            }

            if (item.type === "arrow") {
              return (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  className="flex items-center justify-between px-6 py-3 hover:text-gray-700"
                >
                  <span>{item.label}</span>
                  <ArrowRight />
                </a>
              );
            }

            return (
              <a
                key={item.label}
                href={`#${item.id}`}
                className="block px-6 py-3 hover:text-gray-700"
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </aside>

      {/* ============ MAIN CONTENT ============ */}
      <main className="min-w-0 flex-1 bg-white">
        {/* ---------- 1. Overview (blue) ---------- */}
        <Section id="overview" theme="blue" subtitle="Overview">
          <p className="mb-4 text-[18px] text-gray-700">
            Last updated: <span className="ml-2 font-medium text-gray-900">02-Dec-2026</span>
          </p>
          <h3 className="mb-3 text-[22px] font-medium text-gray-800">Overview</h3>
          <div className="space-y-4 text-[16px] leading-5 text-gray-600">
            <P>
              Fynqua is a digital fintech platform operated by Nexbrites Private Limited
              (“Company”, “we”, “our”, or “us”). We provide digital financial and business
              solutions to retailers, distributors and other authorised users through our
              website, mobile application and associated services.
            </P>
            <P>
              This Privacy Policy explains how we collect, use, store, process, share and protect
              your personal information when you visit our website, register for an account or
              use our Services. We are committed to handling your personal information
              responsibly and transparently, in accordance with applicable data protection laws
              in India.
            </P>
            <P>
              This Privacy Policy applies to all users who access or use Fynqua, including
              retailers, distributors, customers, business partners and other authorised
              individuals. It also applies to information collected through our website, mobile
              application, customer support channels and other communication channels operated
              by us. Information processed independently by third party banks, payment networks
              and financial institutions may also be subject to their respective privacy
              policies.
            </P>
          </div>
        </Section>

        {/* ---------- 2. Information we Collect (purple) ---------- */}
        <Section theme="purple" subtitle="Information we Collect" heading="Information we Collect">
          <p className="mb-6 text-[12px] leading-5 text-gray-600">
            We collect information that helps us create and manage accounts, facilitate financial
            transactions, provide customer support and maintain the security of our platform.
          </p>

          <SubSection id="personal-identification" title="Personal and Identification Information">
            <P>When you register or use our Services, we may collect:</P>
            <Bullets
              items={[
                "Full name and contact details.",
                "Mobile number and email address.",
                "Date of birth, where required.",
                "Business or shop name.",
                "Business address and location.",
                "Government issued identification details, where applicable.",
                "Verification and registration information.",
              ]}
            />
          </SubSection>

          <SubSection id="account-registration" title="Account and Registration Information">
            <P>To create and maintain your Fynqua account, we may collect:</P>
            <Bullets
              items={[
                "Username and account credentials.",
                "Retailer and distributor identification details.",
                "Account registration and profile information.",
                "Account status and service preferences.",
                "Login history and authentication records.",
              ]}
            />
          </SubSection>

          <SubSection id="financial-transaction" title="Financial and Transaction Information">
            <P>
              When you use our financial services, we may collect relevant transaction and
              payment information, including:
            </P>
            <Bullets
              items={[
                "Transaction reference numbers and IDs.",
                "Transaction amounts and status.",
                "Wallet balance and transaction history, where applicable.",
                "Payment and settlement information.",
                "Banking and beneficiary details required to process transactions.",
                "Relevant financial records and service related details.",
              ]}
            />
          </SubSection>

          <SubSection id="aadhaar-verification" title="Aadhaar and Verification Information">
            <P>
              For services such as AEPS, certain identity and authentication information may be
              processed through authorised banking and service partners.
            </P>
            <P>
              Depending on the service, this may include Aadhaar related authentication
              information, verification responses and transaction related records.
            </P>
            <P>
              The information collected and processed will depend on the specific service being
              used and the role of the relevant service provider.
            </P>
          </SubSection>

          <SubSection id="device-technical" title="Device and Technical Information">
            <P>
              When you access our website or application, we may automatically collect certain
              technical information, including:
            </P>
            <Bullets
              items={[
                "IP address.",
                "Device type and operating system.",
                "Browser type and version.",
                "Application usage information.",
                "Date and time of access.",
                "Technical logs and error reports.",
                "Cookies and similar tracking technologies, where applicable.",
              ]}
            />
          </SubSection>
        </Section>

        {/* ---------- 3. How we Use Your Information (teal) ---------- */}
        <Section theme="teal" subtitle="How we Use Your Information" heading="How we Use Your Information">
          <p className="mb-6 text-[12px] leading-5 text-gray-600">
            We use collected information to operate our platform, deliver services, maintain
            security and improve your overall experience.
          </p>

          <SubSection id="use-provide-services" title="To Provide and Manage Our Services">
            <P>We use your information to:</P>
            <Bullets
              items={[
                "Create and manage user accounts.",
                "Provide access to available financial services.",
                "Facilitate AEPS, money transfers, recharges and bill payments.",
                "Manage account and wallet related activities, where applicable.",
                "Display transaction details and account history.",
                "Maintain service records and user profiles.",
              ]}
            />
          </SubSection>

          <SubSection id="use-process-transactions" title="To Process Financial Transactions">
            <P>
              Your information may be used to initiate, authenticate, process, verify and record
              financial transactions.
            </P>
            <P>
              This includes sharing necessary transaction information with authorised banks,
              payment networks and service providers involved in completing the requested
              transaction.
            </P>
          </SubSection>

          <SubSection id="use-verify-identity" title="To Verify Your Identity">
            <P>
              We may use personal and identification information to verify user identities,
              validate account registrations and complete applicable KYC and authentication
              procedures.
            </P>
          </SubSection>

          <SubSection id="use-security-fraud" title="To Maintain Security and Prevent Fraud">
            <P>We process relevant information to:</P>
            <Bullets
              items={[
                "Detect suspicious or unauthorised activities.",
                "Prevent fraudulent transactions.",
                "Monitor account access and unusual behaviour.",
                "Protect user accounts and platform infrastructure.",
                "Investigate security incidents and potential misuse.",
              ]}
            />
          </SubSection>

          <SubSection id="use-communicate" title="To Communicate with You">
            <P>We may use your contact information to send:</P>
            <Bullets
              items={[
                "Account registration and verification updates.",
                "Transaction confirmations and notifications.",
                "Important service related announcements.",
                "Security alerts.",
                "Customer support responses.",
                "Policy and service updates.",
              ]}
            />
          </SubSection>

          <SubSection id="use-improve-platform" title="To Improve Our Platform">
            <P>
              We may analyse usage patterns, technical information and user feedback to improve
              platform functionality, service reliability, performance and user experience.
            </P>
          </SubSection>

          <SubSection id="use-legal-requirements" title="To Comply With Legal Requirements">
            <P>
              We may process information to meet applicable legal, regulatory, financial,
              accounting, reporting and record keeping obligations.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 4. How we Share Your Information (blue) ---------- */}
        <Section theme="blue" subtitle="How we Share Your Information" heading="How we Share Your Information">
          <p className="mb-6 text-[12px] leading-5 text-gray-600">
            We do not sell your personal information to third parties for their independent
            commercial use. However, certain information may be shared when necessary to provide
            our Services or fulfil legal obligations.
          </p>

          <SubSection id="share-banking" title="Banking and Financial Institutions">
            <P>
              We may share relevant information with banks, financial institutions, business
              correspondents and authorised payment networks to facilitate transactions,
              authentication, verification and settlements.
            </P>
          </SubSection>

          <SubSection id="share-partners" title="Payment and Technology Partners">
            <P>
              We may share information with payment processors, technology providers,
              infrastructure partners and other service providers who support the operation and
              delivery of Fynqua.
            </P>
          </SubSection>

          <SubSection id="share-service-providers" title="Service Providers">
            <P>We may engage third party organisations to provide services such as:</P>
            <Bullets
              items={[
                "Cloud hosting and data storage.",
                "Application maintenance and technical support.",
                "Transaction processing.",
                "Customer support.",
                "Security monitoring.",
                "Identity verification.",
              ]}
            />
            <P>
              These providers may process information on our behalf for the purposes of
              delivering their contracted services.
            </P>
          </SubSection>

          <SubSection id="share-government" title="Government and Regulatory Authorities">
            <P>
              We may disclose personal information when required by applicable laws, court
              orders, regulatory authorities or other legally authorised requests.
            </P>
          </SubSection>

          <SubSection id="share-business-transfers" title="Business Transfers">
            <P>
              In the event of a merger, acquisition, restructuring or transfer of business
              assets, relevant information may be transferred to the concerned entity, subject
              to applicable legal requirements.
            </P>
          </SubSection>

          <SubSection id="share-consent" title="With Your Consent">
            <P>
              We may share information for additional purposes when you have provided the
              required consent or when such sharing is otherwise permitted by applicable law.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 5. Data Storage and Retention (purple) ---------- */}
        <Section theme="purple" subtitle="Data Storage and Retention" heading="Data Storage and Retention">
          <SubSection id="where-we-store" title="Where we Store Your Information">
            <P>
              Your information may be stored on secure servers and systems maintained by
              Nexbrites Private Limited or its authorised technology and service providers.
            </P>
          </SubSection>

          <SubSection id="how-long-we-retain" title="How Long we Retain Your Information">
            <P>We retain personal information only for as long as necessary to:</P>
            <Bullets
              items={[
                "Provide our Services.",
                "Maintain user accounts and transaction records.",
                "Meet applicable financial and regulatory requirements.",
                "Resolve disputes and customer complaints.",
                "Detect and prevent fraud.",
                "Fulfil legal and contractual obligations.",
              ]}
            />
            <P>
              When information is no longer required, we will take appropriate steps to delete,
              anonymise or securely dispose of it, subject to applicable legal requirements.
            </P>
          </SubSection>

          <SubSection id="international-transfers" title="International Data Transfers">
            <P>
              Depending on the technology infrastructure and service providers used,
              information may be processed or stored outside your state or country.
            </P>
            <P>
              Any such transfer will be subject to applicable data protection laws and relevant
              safeguards.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 6. How we Protect Your Information (teal) ---------- */}
        <Section theme="teal" subtitle="How we Protect Your Information" heading="How we Protect Your Information">
          <SubSection id="security-measures" title="Security Measures">
            <P>
              We take reasonable technical and organisational measures to protect personal
              information against unauthorised access, loss, misuse, alteration or disclosure.
            </P>
            <P>These measures may include:</P>
            <Bullets
              items={[
                "Access controls and authentication procedures.",
                "Secure data handling practices.",
                "Monitoring and security checks.",
                "Restricted access to sensitive information.",
                "Appropriate safeguards for data storage and processing.",
              ]}
            />
          </SubSection>

          <SubSection id="user-responsibilities" title="User Responsibilities">
            <P>
              You are responsible for maintaining the confidentiality of your Fynqua login
              credentials, passwords and other account authentication details. You should
              immediately notify us if you suspect unauthorised access to your account.
            </P>
          </SubSection>

          <SubSection id="limitations-of-security" title="Limitations of Security">
            <P>
              Although we take reasonable steps to protect your information, no method of
              electronic transmission or storage is completely secure. Therefore, we cannot
              guarantee absolute security.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 7. Your Privacy Rights and Choices (blue) ---------- */}
        <Section theme="blue" subtitle="Your Privacy Rights and Choices" heading="Your Privacy Rights and Choices">
          <p className="mb-6 text-[12px] leading-5 text-gray-600">
            Depending on applicable data protection laws, you may have certain rights regarding
            your personal information.
          </p>

          <SubSection id="right-access" title="Right to Access">
            <P>You may request information about the personal data we process about you.</P>
          </SubSection>

          <SubSection id="right-correction" title="Right to Correction">
            <P>
              You may request corrections to inaccurate, incomplete or outdated personal
              information.
            </P>
          </SubSection>

          <SubSection id="right-erasure" title="Right to Erasure">
            <P>
              You may request deletion of your personal information, subject to applicable legal
              and regulatory retention requirements.
            </P>
          </SubSection>

          <SubSection id="right-withdraw-consent" title="Right to Withdraw Consent">
            <P>
              Where processing is based on your consent, you may withdraw that consent in
              accordance with applicable law.
            </P>
            <P>
              Withdrawal of consent may affect our ability to provide certain services that
              depend on the relevant information.
            </P>
          </SubSection>

          <SubSection id="right-grievance" title="Right to Raise a Grievance">
            <P>
              You may contact us to raise concerns or complaints regarding the collection, use,
              storage or processing of your personal information.
            </P>
          </SubSection>

          <SubSection id="how-to-exercise-rights" title="How to Exercise Your Rights">
            <P>
              To exercise your privacy rights, please contact us through the contact details
              provided in this Privacy Policy.
            </P>
            <P>
              We will review and respond to your request in accordance with applicable legal
              requirements.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 8. Contact & Support (purple) ---------- */}
        <Section
          id="contact-support"
          theme="purple"
          subtitle="Contact & Support"
          heading="Contact & Support"
        >
          <SubSection id="contact-us" title="Contact Us">
            <P>
              If you have any questions, concerns, feedback, or requests regarding this Privacy
              Policy, or require technical support, please contact us through any of the
              following channels:
            </P>
            <div className="space-y-1">
              <p className="font-medium text-gray-800">Nexbrites Pvt. Ltd.</p>
              <p>Email: info@Nexbrites.com</p>
              <p>Mobile No.: +91 9910779531</p>
              <p>
                Address: Plot No 299, Second Floor, Tarla Mohalla Ghitorni, Ghitorni Metro
                Station, South Delhi, New Delhi - 110030
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://fynqua.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#0b6fd6] hover:underline"
                >
                  https://fynqua.com
                </a>
              </p>
            </div>
          </SubSection>
        </Section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
