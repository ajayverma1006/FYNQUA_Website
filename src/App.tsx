import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import Signup from "./pages/auth/Signup";
import LoginPage from "./pages/auth/LoginPage";
import { TermsAndCondition } from "./pages/TermsAndCondition";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { RefundAndCancellationPolicy } from "./pages/RefundAndCancellationPolicy";
import { LeadOnboardingPage } from "./pages/LeadOnboardingPage";

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
      {/*Routes outside of MainLayout*/}
          <Route path="/get-started" element={<LeadOnboardingPage />} />
          <Route path="/auth/signup" element={<Signup/>} />
          <Route path="/auth/login" element={<LoginPage />} />
 
        <Route
        path="*"
        element={
          <MainLayout>
          <Routes> 
          <Route path="/" element={<HomePage />} />
          <Route path="/terms-and-condition" element={<TermsAndCondition />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
          <Route path="/refund-policy" element={<RefundAndCancellationPolicy/>} />


          {/* Platform Pages */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicesPage />} />
          <Route
            path="/how-it-works"
            element={
              <PlaceholderPage
                eyebrow="ONBOARDING"
                title="How It Works"
                description="Step-by-step onboarding, KYC verification, wallet funding, and commission workflows."
                sourcePathHint="src/pages/HowItWorksPage.tsx"
              />
            }
          />
          <Route
            path="/security"
            element={
              <PlaceholderPage
                eyebrow="TRUST & COMPLIANCE"
                title="Security & Clarity"
                description="Transaction transparency, partner disclosures, KYC norms, data privacy, and security standards."
                sourcePathHint="src/pages/SecurityPage.tsx"
              />
            }
          />

          {/* Company & Auth Pages */}
          <Route
            path="/about"
            element={
              <PlaceholderPage
                eyebrow="COMPANY"
                title="About Fynqua"
                description="Our mission to empower everyday Indian retailers and kirana counters as trusted neighborhood banking points."
                sourcePathHint="src/pages/AboutPage.tsx"
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                eyebrow="SUPPORT"
                title="Contact Us"
                description="Reach out to Fynqua partner support, sales, and regional distributor teams."
                sourcePathHint="src/pages/ContactPage.tsx"
              />
            }
          />
          <Route
            path="/partner"
            element={
              <PlaceholderPage
                eyebrow="PARTNER WITH US"
                title="Become a Fynqua Partner"
                description="Apply to join as a Fynqua retailer or distributor and start offering financial services from your shop."
                sourcePathHint="src/pages/PartnerPage.tsx"
              />
            }
          />
          <Route
            path="/login"
            element={
              <PlaceholderPage
                eyebrow="ACCOUNT ACCESS"
                title="Partner Login"
                description="Sign in to access your Fynqua retailer or distributor dashboard."
                sourcePathHint="src/pages/LoginPage.tsx"
              />
            }
          />
          <Route
            path="/signup"
            element={
              <PlaceholderPage
                eyebrow="GET STARTED"
                title="Create Your Fynqua Account"
                description="Register your shop and complete KYC verification to activate services."
                sourcePathHint="src/pages/SignUpPage.tsx"
              />
            }
          />

          {/* Legal Pages */}
          <Route
            path="/terms"
            element={
              <PlaceholderPage
                eyebrow="LEGAL"
                title="Terms & Conditions"
                description="Platform terms governing retailer and distributor usage of Fynqua services."
                sourcePathHint="src/pages/TermsPage.tsx"
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <PlaceholderPage
                eyebrow="LEGAL"
                title="Privacy Policy"
                description="How Fynqua collects, processes, and protects partner and customer information."
                sourcePathHint="src/pages/PrivacyPage.tsx"
              />
            }
          />
          <Route
            path="/grievance"
            element={
              <PlaceholderPage
                eyebrow="LEGAL & SUPPORT"
                title="Grievance Information"
                description="Escalation matrix, nodal officer details, and support resolution timelines."
                sourcePathHint="src/pages/GrievancePage.tsx"
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
          </MainLayout>
      }
      />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
