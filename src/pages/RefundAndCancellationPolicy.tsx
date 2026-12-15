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
    label: "Transaction Cancellation",
    type: "chevron",
    children: [
      { label: "Cancellation of Transactions", id: "cancellation-of-transactions" },
      { label: "Pending Transactions", id: "pending-transactions" },
      { label: "Cancellation by Fynqua", id: "cancellation-by-fynqua" },
    ],
  },
  {
    label: "Refund Eligibility",
    type: "chevron",
    children: [
      { label: "Failed Transactions", id: "failed-transactions" },
      { label: "Duplicate Transactions", id: "duplicate-transactions" },
      { label: "Unsuccessful Recharge or Bill Payment", id: "unsuccessful-recharge-bill-payment" },
      { label: "Incorrect or Disputed Transactions", id: "incorrect-disputed-transactions" },
    ],
  },
  {
    label: "Non-Refundable Transactions",
    type: "chevron",
    children: [
      { label: "Successfully Completed Transactions", id: "successfully-completed-transactions" },
      { label: "Incorrect Transaction Details", id: "incorrect-transaction-details" },
      { label: "Service Charges and Commissions", id: "service-charges-commissions" },
      { label: "Third-Party Service Issues", id: "third-party-service-issues" },
    ],
  },
  {
    label: "Refund Processing and Timeline",
    type: "chevron",
    children: [
      { label: "Refund Verification", id: "refund-verification" },
      { label: "Refund Processing Time", id: "refund-processing-time" },
      { label: "Delays in Refund Processing", id: "delays-in-refund-processing" },
    ],
  },
  {
    label: "How to Raise a Refund or Cancellation Request",
    type: "chevron",
    children: [
      { label: "Submitting a Request", id: "submitting-a-request" },
      { label: "Information Required", id: "information-required" },
      { label: "Review and Resolution", id: "review-and-resolution" },
    ],
  },
  {
    label: "Policy Exceptions and Updates",
    type: "chevron",
    children: [
      { label: "Exceptional Circumstances", id: "exceptional-circumstances" },
      { label: "Changes to This Policy", id: "changes-to-this-policy" },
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
      <h2 className="text-[30px] font-semibold leading-tight">Refund & Cancellation Policy</h2>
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
    <h4 className="mb-2 text-[22px] font-medium text-gray-800">{title}</h4>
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
export const RefundAndCancellationPolicy: React.FC = () => {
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
              Fynqua, operated by Nexbrites Private Limited (“Company”, “we”, “our”, or “us”),
              provides digital financial and business services to retailers, distributors and
              authorised users through its website and mobile application.
            </P>
            <P>
              This Refund & Cancellation Policy explains the terms and conditions governing
              transaction cancellations, failed payments, refunds and related payment disputes
              arising from the use of Fynqua services.
            </P>
            <P>
              This policy applies to transactions and services available through Fynqua,
              including:
            </P>
            <Bullets
              items={[
                "Aadhaar Enabled Payment System (AEPS).",
                "Domestic Money Transfer (DMT).",
                "Mobile and DTH Recharges.",
                "Utility Bill Payments.",
                "Micro ATM and mPOS services, where available.",
                "Wallet and account-related services, where applicable.",
                "Other digital financial services offered through the platform.",
              ]}
            />
            <P>
              By using Fynqua and initiating a transaction, you agree to the terms outlined in
              this policy.
            </P>
          </div>
        </Section>

        {/* ---------- 2. Transaction Cancellation (purple) ---------- */}
        <Section theme="purple" subtitle="Transaction Cancellation" heading="Transaction Cancellation">
          <SubSection id="cancellation-of-transactions" title="Cancellation of Transactions">
            <P>
              Once a financial transaction has been successfully initiated and processed through
              Fynqua, it generally cannot be cancelled or reversed directly through the platform.
            </P>
            <P>
              Certain transactions may be eligible for cancellation or reversal depending on
              their status, the nature of the service and the policies of the relevant banking or
              service partner.
            </P>
          </SubSection>

          <SubSection id="pending-transactions" title="Pending Transactions">
            <P>
              A transaction may remain pending due to network interruptions, technical issues,
              banking delays or responses awaited from the relevant service provider.
            </P>
            <P>In such cases:</P>
            <Bullets
              items={[
                "Users should allow the transaction status to be updated before initiating another transaction.",
                "The transaction will be verified with the relevant service provider or banking partner.",
                "If the transaction is confirmed as unsuccessful, the applicable reversal or refund process will be initiated.",
                "Users should avoid repeating the same transaction until the status of the original transaction is confirmed.",
              ]}
            />
          </SubSection>

          <SubSection id="cancellation-by-fynqua" title="Cancellation by Fynqua">
            <P>
              Fynqua reserves the right to reject, suspend or cancel a transaction where
              necessary due to suspected fraudulent activity, technical issues, incorrect
              information, security concerns or instructions from authorised banking and
              regulatory partners.
            </P>
            <P>
              Any applicable refund or reversal will be handled in accordance with the relevant
              transaction status and applicable service-provider procedures.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 3. Refund Eligibility (teal) ---------- */}
        <Section theme="teal" subtitle="Refund Eligibility" heading="Refund Eligibility">
          <SubSection id="failed-transactions" title="Failed Transactions">
            <P>
              If an amount has been debited from your account but the requested service has not
              been successfully completed, the transaction will be reviewed.
            </P>
            <P>
              Where the transaction is confirmed as unsuccessful, the applicable amount will be
              eligible for reversal or refund, subject to verification and the processing
              procedures of the relevant banking or payment partner.
            </P>
          </SubSection>

          <SubSection id="duplicate-transactions" title="Duplicate Transactions">
            <P>
              If the same transaction amount is debited more than once due to a technical issue,
              network failure or processing error, the duplicate transaction may be eligible for
              a refund after verification.
            </P>
          </SubSection>

          <SubSection
            id="unsuccessful-recharge-bill-payment"
            title="Unsuccessful Recharge or Bill Payment"
          >
            <P>
              If a recharge or bill payment fails but the amount has been debited, the
              transaction will be checked with the relevant service provider.
            </P>
            <P>
              If the payment is confirmed as unsuccessful, the applicable refund or reversal will
              be processed according to the service provider’s settlement and refund procedures.
            </P>
          </SubSection>

          <SubSection id="incorrect-disputed-transactions" title="Incorrect or Disputed Transactions">
            <P>
              If you believe that a transaction has been processed incorrectly, you may raise a
              complaint with our support team.
            </P>
            <P>
              Each request will be reviewed based on transaction records, available supporting
              information and confirmation from the relevant service provider or banking partner.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 4. Non-Refundable Transactions (blue) ---------- */}
        <Section theme="blue" subtitle="Non-Refundable Transactions" heading="Non-Refundable Transactions">
          <SubSection
            id="successfully-completed-transactions"
            title="Successfully Completed Transactions"
          >
            <P>
              Transactions that have been successfully processed and for which the requested
              service has been delivered are generally non-refundable and non-cancellable.
            </P>
          </SubSection>

          <SubSection id="incorrect-transaction-details" title="Incorrect Transaction Details">
            <P>
              Fynqua will not be responsible for refunds arising from incorrect beneficiary
              details, mobile numbers, account information or other details entered incorrectly
              by the user, where the transaction has been successfully processed.
            </P>
          </SubSection>

          <SubSection id="service-charges-commissions" title="Service Charges and Commissions">
            <P>
              Applicable service charges, convenience fees, commissions or other charges
              associated with successfully completed transactions are generally non-refundable,
              except where a refund is required under applicable law or the relevant
              service-provider arrangement.
            </P>
          </SubSection>

          <SubSection id="third-party-service-issues" title="Third-Party Service Issues">
            <P>
              Refunds for services processed through external banks, payment networks, telecom
              operators or other service providers will be subject to their applicable terms,
              verification procedures and refund policies.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 5. Refund Processing and Timeline (purple) ---------- */}
        <Section
          theme="purple"
          subtitle="Refund Processing and Timeline"
          heading="Refund Processing and Timeline"
        >
          <SubSection id="refund-verification" title="Refund Verification">
            <P>
              All refund requests are subject to verification of the transaction status with the
              relevant banking partner, payment processor or service provider.
            </P>
          </SubSection>

          <SubSection id="refund-processing-time" title="Refund Processing Time">
            <P>
              Once a refund or reversal is approved, the processing time may vary depending on
              the payment method, banking partner and transaction type.
            </P>
            <P>
              The amount will generally be credited to the original payment source or the
              applicable account through which the transaction was initiated, subject to the
              relevant payment arrangements.
            </P>
          </SubSection>

          <SubSection id="delays-in-refund-processing" title="Delays in Refund Processing">
            <P>
              Fynqua is not responsible for delays caused by banking systems, payment gateways,
              network interruptions or third-party service providers beyond our reasonable
              control.
            </P>
            <P>
              If a refund has not been received within the expected processing period, users may
              contact our support team with the relevant transaction details for further
              assistance.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 6. How to Raise a Request (teal) ---------- */}
        <Section
          theme="teal"
          subtitle="How to Raise a Refund or Cancellation Request"
          heading="How to Raise a Refund or Cancellation Request"
        >
          <SubSection id="submitting-a-request" title="Submitting a Request">
            <P>
              If you experience a failed transaction, duplicate debit, incorrect transaction
              status or any other payment-related issue, you may contact our customer support
              team to raise a request.
            </P>
          </SubSection>

          <SubSection id="information-required" title="Information Required">
            <P>To help us investigate your request efficiently, please provide:</P>
            <Bullets
              items={[
                "Registered mobile number.",
                "Retailer or distributor ID, where applicable.",
                "Transaction ID or reference number.",
                "Transaction date and amount.",
                "Service or transaction type.",
                "Description of the issue.",
                "Relevant transaction screenshot or payment confirmation, where available.",
              ]}
            />
          </SubSection>

          <SubSection id="review-and-resolution" title="Review and Resolution">
            <P>
              Once your request is received, our support team will review the details and
              coordinate with the relevant banking or service partner, wherever required.
            </P>
            <P>
              You will be informed about the progress or resolution of your request through the
              registered contact details or available support channels.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 7. Policy Exceptions and Updates (blue) ---------- */}
        <Section theme="blue" subtitle="Policy Exceptions and Updates" heading="Policy Exceptions and Updates">
          <SubSection id="exceptional-circumstances" title="Exceptional Circumstances">
            <P>
              Refund and cancellation requests that do not fall under the standard conditions
              outlined above may be reviewed on a case-by-case basis.
            </P>
            <P>
              Any exception will be considered based on the nature of the transaction,
              supporting evidence, applicable legal requirements and the relevant
              service-provider arrangements.
            </P>
          </SubSection>

          <SubSection id="changes-to-this-policy" title="Changes to This Policy">
            <P>
              Nexbrites Private Limited reserves the right to modify or update this Refund &
              Cancellation Policy from time to time to reflect changes in our services, business
              practices or applicable regulatory requirements.
            </P>
            <P>
              Any updated version will be published on this page along with the revised
              effective date.
            </P>
            <P>
              Users are encouraged to review this policy periodically to stay informed about the
              applicable refund and cancellation terms.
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
              If you have any questions, concerns, feedback, or requests regarding this Refund &
              Cancellation Policy, or require technical support, please contact us through any
              of the following channels:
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

export default RefundAndCancellationPolicy;
