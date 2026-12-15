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
    label: "Communication & Agreement",
    type: "chevron",
    children: [
      { label: "Communication", id: "communication" },
      { label: "Acknowledgement", id: "acknowledgement" },
    ],
  },
  {
    label: "Payments, Purchases & Conditions",
    type: "chevron",
    children: [
      { label: "Purchases", id: "purchases" },
      { label: "Contests, Sweepstakes and Promotions", id: "contests" },
      { label: "Subscription", id: "subscription" },
      { label: "Free Trials", id: "free-trials" },
      { label: "Fee Changes", id: "fee-changes" },
      { label: "Refund", id: "refund" },
    ],
  },
  {
    label: "Account & Platform Usage",
    type: "chevron",
    children: [
      { label: "Account", id: "account" },
      { label: "No Use by Minors", id: "no-use-by-minors" },
      { label: "Prohibited Users", id: "prohibited-users" },
      { label: "Analytics", id: "analytics" },
      { label: "Changes to Services", id: "changes-to-services" },
    ],
  },
  {
    label: "Content & Intellectual Property",
    type: "chevron",
    children: [
      { label: "Content", id: "content" },
      { label: "Intellectual Property", id: "intellectual-property" },
      { label: "Error Reporting & Feedback", id: "error-reporting-feedback" }, // FIXED: unique id
    ],
  },
  {
    label: "Third-Party Services",
    type: "chevron",
    children: [{ label: "Links to Other Websites", id: "links-to-other-websites" }],
  },
  {
    label: "Service Availability & Liability",
    type: "chevron",
    children: [
      { label: "Disclaimer of Warranty", id: "disclaimer-of-warranty" },
      { label: "Limitation Of Liability", id: "limitation-of-liability" },
    ],
  },
  { 
    label: "Termination & legal Terms", 
    type: "chevron",
    children: [
      { label: "Termination", id: "termination" },
      { label: "Governing Law", id: "governing-law" },
      { label: "Amendments To Terms", id: "amendments-to-terms" },
      { label: "Waiver and Severability", id: "waiver-and-severability" },
    ],
  },
  { 
    label: "Contact & Support", 
    type: "chevron",
    children: [
      { label: "Contact Us", id: "contact-us" },
    ],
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

// Gradient banner + section content
const Section: React.FC<{
  id?: string;
  theme: Theme;
  subtitle: string;
  heading?: string;
  children: React.ReactNode;
}> = ({ id, theme, subtitle, heading, children }) => (
  <section id={id} className="scroll-mt-0">
    {/* <div className={`${THEMES[theme]} px-8 py-6 text-white`}> */}
    <div className={`${THEMES[theme]} sticky top-[72px] z-10 px-8 py-6 text-white`}>
      <h2 className="text-[30px] font-semibold leading-tight">Terms & Conditions</h2>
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
  // <div id={id} className="mb-6 scroll-mt-6">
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
export const TermsAndCondition: React.FC = () => {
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
              Welcome to Fynqua (“Company”, “we”, “our”, “us”)! These Terms of Service (“Terms”,
              “Terms of Service”) govern your use of our website located at www.fynqua.com
              (together or individually “Service”) operated by Nexbrites Private Limited. Our
              Privacy Policy also governs your use of our Service and explains how we collect,
              safeguard and disclose information that results from your use of our web pages.
            </P>
            <P>
              Your agreement with us includes these Terms and our Privacy Policy (“Agreements”).
              You acknowledge that you have read and understood Agreements, and agree to be bound
              of them.
            </P>
            <P>
              If you do not agree with (or cannot comply with) Agreements, then you may not use
              the Service, but please let us know by emailing at info@nexbrites.com so we can try
              to find a solution. These Terms apply to all visitors, users and others who wish to
              access or use Service.
            </P>
            <P>
              Nexbrites provides a comprehensive suite of business-to-business (B2B) digital
              payment and financial services, including Bharat Bill Payment System (BBPS),
              Aadhaar Enabled Payment System (AEPs), MATM, utility & Bill Payment, Payment
              Gateway solutions, and other digital financial transactions.
            </P>
          </div>
        </Section>

        {/* ---------- 2. Communication & Agreement (purple) ---------- */}
        <Section theme="purple" subtitle="Communication & Agreement" heading="Communication & Agreement">
          <SubSection id="communication" title="Communication">
            <P>
              By using our Service, you agree to subscribe to newsletters, marketing or
              promotional materials and other information we may send. However, you may opt out
              of receiving any, or all, of these communications from us by following the
              unsubscribe link or by emailing at info@nexbrites.com.
            </P>
          </SubSection>
          <SubSection id="acknowledgement" title="Acknowledgement">
            <P caps>
              By using Service or other services provided by us, you acknowledge that you have
              read these Terms of Service and agree to be bound by them.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 3. Payments, Purchases & Subscriptions (teal) ---------- */}
        <Section
          theme="teal"
          subtitle="Payments, Purchases & Subscriptions"
          heading="Payments, Purchases & Subscription"
        >
          <SubSection id="purchases" title="Purchases">
            <P>
              If you wish to purchase any product or service made available through Service
              (“Purchase”), you may be asked to supply certain information relevant to your
              Purchase including but not limited to, your credit or debit card number, the
              expiration date of your card, your billing address, and your shipping information.
            </P>
            <P>
              You represent and warrant that: (i) you have the legal right to use any card(s) or
              other payment method(s) in connection with any Purchase; and that (ii) the
              information you supply to us is true, correct and complete.
            </P>
            <P>
              We may employ the use of third party services for the purpose of facilitating
              payment and the completion of Purchases. By submitting your information, you grant
              us the right to provide the information to these third parties subject to our
              Privacy Policy.
            </P>
            <P>
              We reserve the right to refuse or cancel your order at any time for reasons
              including but not limited to: product or service availability, errors in the
              description or price of the product or service, error in your order or other
              reasons.
            </P>
            <P>
              We reserve the right to refuse or cancel your order if fraud or an unauthorized or
              illegal transaction is suspected.
            </P>
          </SubSection>

          <SubSection id="contests" title="Contests, Sweepstakes and Promotions">
            <P>
              Any contests, sweepstakes or other promotions (collectively, “Promotions”) made
              available through Service may be governed by rules that are separate from these
              Terms of Service. If you participate in any Promotions, please review the
              applicable rules as well as our Privacy Policy. If the rules for a Promotion
              conflict with these Terms of Service, Promotion rules will apply.
            </P>
          </SubSection>

          <SubSection id="subscription" title="Subscriptions">
            <P>
              Some parts of Service are billed on a subscription basis (“Subscription(s)”). You
              will be billed in advance on a recurring and periodic basis (“Billing Cycle”).
              Billing cycles will be set depending on the type of subscription plan you select
              when purchasing a Subscription.
            </P>
            <P>
              At the end of each Billing Cycle, your Subscription will automatically renew under
              the exact same conditions unless you cancel it or Nexbrites Private Limited cancels
              it. You may cancel your Subscription renewal either through your online account
              management page or by contacting info@Nexbrites.com customer support team. A valid
              payment method is required to process the payment for your subscription. You shall
              provide Nexbrites Private Limited with accurate and complete billing information
              that may include but not limited to full name, address, state, postal or zip code,
              telephone number, and a valid payment method information. By submitting such
              payment information, you automatically authorize Nexbrites Private Limited to
              charge all Subscription fees incurred through your account to any such payment
              instruments.
            </P>
            <P>
              Should automatic billing fail to occur for any reason, Nexbrites Private Limited
              reserves the right to terminate your access to the Service with immediate effect.
            </P>
          </SubSection>

          <SubSection id="free-trials" title="Free Trial">
            <P>
              Fynqua may, at its sole discretion, offer a Subscription with a free trial for a
              limited period of time (“Free Trial”).
            </P>
            <P>You may be required to enter your billing information in order to sign up for Free Trial.</P>
            <P>
              If you do enter your billing information when signing up for Free Trial, you will
              not be charged by Nexbrites Private Limited until Free Trial has expired. On the
              last day of Free Trial period, unless you cancelled your Subscription, you will be
              automatically charged the applicable Subscription fees for the type of Subscription
              you have selected. At any time and without notice, Nexbrites Private Limited
              reserves the right to (i) modify Terms of Service of Free Trial offer, or (ii)
              cancel such Free Trial offer.
            </P>
          </SubSection>

          <SubSection id="fee-changes" title="Fee Changes">
            <P>
              Fynqua, in its sole discretion and at any time, may modify Subscription fees for
              the Subscriptions. Any Subscription fee change will become effective at the end of
              the then-current Billing Cycle. Fynqua will provide you with a reasonable prior
              notice of any change in Subscription fees to give you an opportunity to terminate
              your Subscription before such change becomes effective. Your continued use of
              Service after Subscription fee change comes into effect constitutes your agreement
              to pay the modified Subscription fee amount.
            </P>
          </SubSection>

          <SubSection id="refund" title="Refunds">
            <P>We issue refunds for Contracts within 15 days of the original purchase of the Contract.</P>
          </SubSection>
        </Section>

        {/* ---------- 4. Account & Platform Usage (blue) ---------- */}
        <Section theme="blue" subtitle="Account & Platform Usage" heading="Account & Platform Usage">
          <SubSection id="account" title="Accounts">
            <P>
              When you create an account with us, you guarantee that you are above the age of
              18, and that the information you provide us is accurate, complete, and current at
              all times. Inaccurate, incomplete, or obsolete information may result in the
              immediate termination of your account on Service.
            </P>
            <P>
              You are responsible for maintaining the confidentiality of your account and
              password, including but not limited to the restriction of access to your computer
              and/or account. You agree to accept responsibility for any and all activities or
              actions that occur under your account and/or password, whether your password is
              with our Service or a third-party service. You must notify us immediately upon
              becoming aware of any breach of security or unauthorized use of your account.
            </P>
            <P>
              You may not use as a username the name of another person or entity or that is not
              lawfully available for use, a name or trademark that is subject to any rights of
              another person or entity other than you, without appropriate authorization. You may
              not use as a username any name that is offensive, vulgar or obscene.
            </P>
            <P>
              We reserve the right to refuse service, terminate accounts, remove or edit content,
              or cancel orders in our sole discretion.
            </P>
          </SubSection>

          <SubSection id="no-use-by-minors" title="No Use by Minors">
            <P>
              Service is intended only for access and use by individuals at least eighteen (18)
              years old. By accessing or using Service, you warrant and represent that you are at
              least eighteen (18) years of age and with the full authority, right, and capacity
              to enter into this agreement and abide by all of the terms and conditions of Terms.
              If you are not at least eighteen (18) years old, you are prohibited from both the
              access and usage of Service.
            </P>
          </SubSection>

          <SubSection id="prohibited-users" title="Prohibited Users">
            <P>
              You may use Service only for lawful purposes and in accordance with Terms. You
              agree not to use Service:
            </P>
            <Bullets
              items={[
                "In any way that violates any applicable national or international law or regulation.",
                "For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content or otherwise.",
                "To transmit, or procure the sending of, any advertising or promotional material, including any junk mail, chain letter, spam, or any other similar solicitation.",
                "To impersonate or attempt to impersonate Company, a Company employee, another user, or any other person or entity.",
                "In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful, or in connection with any unlawful, illegal, fraudulent, or harmful purpose or activity.",
                "To engage in any other conduct that restricts or inhibits anyone’s use or enjoyment of Service, or which, as determined by us, may harm or offend Company or users of Service or expose them to liability.",
              ]}
            />
            <P>Additionally, you agree not to:</P>
            <Bullets
              items={[
                "Use Service in any manner that could disable, overburden, damage, or impair Service or interfere with any other party’s use of Service, including their ability to engage in real time activities through Service.",
                "Use any robot, spider, or other automatic device, process, or means to access Service for any purpose, including monitoring or copying any of the material on Service.",
                "Use any manual process to monitor or copy any of the material on Service or for any other unauthorized purpose without our prior written consent.",
                "Use any device, software, or routine that interferes with the proper working of Service.",
                "Introduce any viruses, trojan horses, worms, logic bombs, or other material which is malicious or technologically harmful.",
                "Attempt to gain unauthorized access to, interfere with, damage, or disrupt any parts of Service, the server on which Service is stored, or any server, computer, or database connected to Service.",
                "Attack Service via a denial-of-service attack or a distributed denial-of-service attack.",
                "Take any action that may damage or falsify Company rating.",
                "Otherwise attempt to interfere with the proper working of Service.",
              ]}
            />
          </SubSection>

          <SubSection id="analytics" title="Analytics">
            <P>We may use third-party Service Providers to monitor and analyze the use of our Service.</P>
          </SubSection>

          <SubSection id="changes-to-services" title="Changes to Service">
            <P>
              We reserve the right to withdraw or amend our Service, and any service or material
              we provide via Service, in our sole discretion without notice. We will not be
              liable if for any reason all or any part of Service is unavailable at any time or
              for any period. From time to time, we may restrict access to some parts of Service,
              or the entire Service, to users, including registered users.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 5. Content & Intellectual Property (purple) ---------- */}
        <Section
          theme="purple"
          subtitle="Content & Intellectual Property"
          heading="Content & Intellectual Property"
        >
          <SubSection id="content" title="Content">
            <P>
              Our Service allows you to post, link, store, share and otherwise make available
              certain information, text, graphics, videos, or other material (“Content”). You are
              responsible for Content that you post on or through Service, including its
              legality, reliability, and appropriateness.
            </P>
            <P>
              By posting Content on or through Service, You represent and warrant that: (i)
              Content is yours (you own it) and/or you have the right to use it and the right to
              grant us the rights and license as provided in these Terms, and (ii) that the
              posting of your Content on or through Service does not violate the privacy rights,
              publicity rights, copyrights, contract rights or any other rights of any person or
              entity. We reserve the right to terminate the account of anyone found to be
              infringing on a copyright.
            </P>
            <P>
              You retain any and all of your rights to any Content you submit, post or display on
              or through Service and you are responsible for protecting those rights. We take no
              responsibility and assume no liability for Content you or any third party posts on
              or through Service. However, by posting Content using Service you grant us the
              right and license to use, modify, publicly perform, publicly display, reproduce,
              and distribute such Content on and through Service. You agree that this license
              includes the right for us to make your Content available to other users of Service,
              who may also use your Content subject to these Terms.
            </P>
            <P>
              Nexbrites Private Limited has the right but not the obligation to monitor and edit
              all Content provided by users. In addition, Content found on or through this
              Service are the property of Nexbrites Private Limited or used with permission. You
              may not distribute, modify, transmit, reuse, download, repost, copy, or use said
              Content, whether in whole or in part, for commercial purposes or for personal gain,
              without express advance written permission from us.
            </P>
          </SubSection>

          <SubSection id="intellectual-property" title="Intellectual Property">
            <P>
              Service and its original content (excluding Content provided by users), features
              and functionality are and will remain the exclusive property of Nexbrites Private
              Limited and its licensors. Service is protected by copyright, trademark, and other
              laws of and foreign countries. Our trademarks may not be used in connection with
              any product or service without the prior written consent of Nexbrites Private
              Limited.
            </P>

            <h5 className="pt-2 text-[13px] font-medium text-gray-800">Copyright Policy</h5>
            <P>
              We respect the intellectual property rights of others. It is our policy to respond
              to any claim that Content posted on Service infringes on the copyright or other
              intellectual property rights (“Infringement”) of any person or entity.
            </P>
            <P>
              If you are a copyright owner, or authorized on behalf of one, and you believe that
              the copyrighted work has been copied in a way that constitutes copyright
              infringement, please submit your claim via email to info@Nexbrites.com, with the
              subject line: “Copyright Infringement” and include in your claim a detailed
              description of the alleged Infringement.
            </P>
            <P>
              You may be held accountable for damages (including costs and attorneys’ fees) for
              misrepresentation or bad-faith claims on the infringement of any Content found on
              and/or through Service on your copyright.
            </P>
          </SubSection>

          <SubSection id="error-reporting-feedback" title="Error Reporting and Feedback">
            <P>
              You may provide us either directly at info@Nexbrites.com or via third party sites
              and tools with information and feedback concerning errors, suggestions for
              improvements, ideas, problems, complaints, and other matters related to our Service
              (“Feedback”). You acknowledge and agree that: (i) you shall not retain, acquire or
              assert any intellectual property right or other right, title or interest in or to
              the Feedback; (ii) Company may have development ideas similar to the Feedback;
              (iii) Feedback does not contain confidential information or proprietary information
              from you or any third party; and (iv) Company is not under any obligation of
              confidentiality with respect to the Feedback. In the event the transfer of the
              ownership to the Feedback is not possible due to applicable mandatory laws, you
              grant Company and its affiliates an exclusive, transferable, irrevocable,
              free-of-charge, sub-licensable, unlimited and perpetual right to use (including
              copy, modify, create derivative works, publish, distribute and commercialize)
              Feedback in any manner and for any purpose.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 6. Third-Party Services (teal) ---------- */}
        <Section theme="teal" subtitle="Third-Party Services" heading="Third Party Services">
          <SubSection id="links-to-other-websites" title="Links to Other Web Sites">
            <P>
              Our Service may contain links to third party web sites or services that are not
              owned or controlled by Nexbrites Private Limited. Nexbrites Private Limited has no
              control over, and assumes no responsibility for the content, privacy policies, or
              practices of any third party web sites or services. We do not warrant the offerings
              of any of these entities/individuals or their websites.
            </P>
            <P caps>
              You acknowledge and agree that Company shall not be responsible or liable, directly
              or indirectly, for any damage or loss caused or alleged to be caused by or in
              connection with use of or reliance on any such content, goods or services available
              on or through any such third party web sites or services.
            </P>
            <P caps>
              We strongly advise you to read the terms of service and privacy policies of any
              third party web sites or services that you visit.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 7. Service Availability & Liability (blue) ---------- */}
        <Section
          theme="blue"
          subtitle="Service Availability & Liability"
          heading="Service Availability & Liability"
        >
          <SubSection id="disclaimer-of-warranty" title="Disclaimer of Warranty">
            <P caps>
              These services are provided by company on an as is and as available basis. Company
              makes no representations or warranties of any kind, express or implied, as to the
              operation of their services, or the information, content or materials included
              therein. You expressly agree that your use of these services, their content, and
              any services or items obtained from us is at your sole risk.
            </P>
            <P caps>
              Neither company nor any person associated with company makes any warranty or
              representation with respect to the completeness, security, reliability, quality,
              accuracy, or availability of the services. Without limiting the foregoing, neither
              company nor anyone associated with company represents or warrants that the
              services, their content, or any services or items obtained through the services
              will be accurate, reliable, error-free, or uninterrupted, that defects will be
              corrected, that the services or the server that makes it available are free of
              viruses or other harmful components or that the services or any services or items
              obtained through the services will otherwise meet your needs or expectations.
            </P>
            <P caps>
              Company hereby disclaims all warranties of any kind, whether express or implied,
              statutory, or otherwise, including but not limited to any warranties of
              merchantability, non-infringement, and fitness for particular purpose.
            </P>
            <P caps>
              The foregoing does not affect any warranties which cannot be excluded or limited
              under applicable law.
            </P>
          </SubSection>

          <SubSection id="limitation-of-liability" title="Limitation of Liability">
            <P caps>
              Except as prohibited by law, you will hold us and our officers, directors,
              employees, and agents harmless for any indirect, punitive, special, incidental, or
              consequential damage, however it arises (including attorneys’ fees and all related
              costs and expenses of litigation and arbitration, or at trial or on appeal, if any,
              whether or not litigation or arbitration is instituted), whether in an action of
              contract, negligence, or other tortious action, or arising out of or in connection
              with this agreement, including without limitation any claim for personal injury or
              property damage, arising from this agreement and any violation by you of any
              federal, state, or local laws, statutes, rules, or regulations, even if company has
              been previously advised of the possibility of such damage. Except as prohibited by
              law, if there is liability found on the part of company, it will be limited to the
              amount paid for the products and/or services, and under no circumstances will there
              be consequential or punitive damages. Some states do not allow the exclusion or
              limitation of punitive, incidental or consequential damages, so the prior
              limitation or exclusion may not apply to you.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 8. Termination & Legal Terms (purple) ---------- */}
        <Section
          id="termination-legal-terms"
          theme="purple"
          subtitle="Termination & Legal Terms"
          heading="Termination & Legal Terms"
        >
          <SubSection id="termination" title="Termination">
            <P>
              We may terminate or suspend your account and bar access to Service immediately,
              without prior notice or liability, under our sole discretion, for any reason
              whatsoever and without limitation, including but not limited to a breach of Terms.
            </P>
            <P>If you wish to terminate your account, you may simply discontinue using Service.</P>
            <P>
              All provisions of Terms which by their nature should survive termination shall
              survive termination, including, without limitation, ownership provisions, warranty
              disclaimers, indemnity and limitations of liability.
            </P>
          </SubSection>

          <SubSection id="governing-law" title="Governing Law">
            <P>
              These Terms shall be governed and construed in accordance with the laws of India,
              which governing law applies to agreement without regard to its conflict of law
              provisions. The courts located in Delhi, India, shall have jurisdiction over any
              disputes arising out of or in connection with these Terms and the use of our
              Service. Our failure to enforce any right or provision of these Terms will not be
              considered a waiver of those rights. If any provision of these Terms is held to be
              invalid or unenforceable by a court, the remaining provisions of these Terms will
              remain in effect. These Terms constitute the entire agreement between us regarding
              our Service and supersede and replace any prior agreements we might have had
              between us regarding Service.
            </P>
          </SubSection>

          <SubSection id="amendments-to-terms" title="Amendments to Terms">
            <P>
              We may amend Terms at any time by posting the amended terms on this site. It is
              your responsibility to review these Terms periodically.
            </P>
            <P>
              Your continued use of the Platform following the posting of revised Terms means
              that you accept and agree to the changes. You are expected to check this page
              frequently so you are aware of any changes, as they are binding on you.
            </P>
          </SubSection>

          <SubSection id="waiver-and-severability" title="Waiver and Severability">
            <P>
              No waiver by Company of any term or condition set forth in Terms shall be deemed a
              further or continuing waiver of such term or condition or a waiver of any other
              term or condition, and any failure of Company to assert a right or provision under
              Terms shall not constitute a waiver of such right or provision.
            </P>
            <P>
              If any provision of Terms is held by a court or other tribunal of competent
              jurisdiction to be invalid, illegal or unenforceable for any reason, such provision
              shall be eliminated or limited to the minimum extent such that the remaining
              provisions of Terms will continue in full force and effect.
            </P>
          </SubSection>
        </Section>

        {/* ---------- 9. Contact & Support (teal) ---------- */}
        <Section
          id="contact-support"
          theme="teal"
          subtitle="Contact & Support"
          heading="Contact & Support"
        >
          <SubSection id="contact-us" title="Contact Us">
            <P>
              If you have any questions, concerns, feedback, or requests regarding these Terms
              and Conditions, or require technical support, please contact us through any of the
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

export default TermsAndCondition;