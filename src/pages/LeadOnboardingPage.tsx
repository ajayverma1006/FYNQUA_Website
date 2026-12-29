import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown } from "lucide-react";

/* ---------- API ---------- */
const BASE = "/lead-api"; // vite proxy -> http://api.fynqua.com
const ENV = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env;

async function post(path: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apitoken: ENV.VITE_LEAD_API_TOKEN ?? "",
      ...headers, 
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.HasError) {
    console.error(path, res.status, data?.Errors);
    throw new Error("Unable to submit your details right now.");
  }
  return data;
}

// Login helper: usertoken return karta hai
async function getUserToken(): Promise<string> {
  const data = await post("/AA/login", {
    Username: ENV.VITE_LEAD_USERNAME,
    Password: ENV.VITE_LEAD_PASSWORD,
  });
  if (!data.UserToken) throw new Error("Unable to submit your details right now.");
  return data.UserToken;
}

// Auto login, phir lead insert
async function createLead(v: LeadFormValues): Promise<void> {
  const usertoken = await getUserToken();
  console.log(usertoken);
  await post(
    "/UserLead/UserLeadMasterInsert",
    {
      UserTypeId: Number(v.userType),
      FirstName: v.firstName.trim(),
      MiddleName: "",
      LastName: v.lastName.trim(),
      GenderId: Number(v.gender),
      EmailId: v.email.trim(),
      MobileNo: v.mobileNumber,
      Address: v.address.trim(),
    },
    { usertoken: usertoken }
  );
}

/* ---------- Form ---------- */
export interface LeadFormValues {
  firstName: string;
  lastName: string;
  userType: string;
  gender: string;
  email: string;
  mobileNumber: string;
  address: string;
}

type Field = keyof LeadFormValues;
type FormErrors = Partial<Record<Field, string>>;

const INITIAL_VALUES: LeadFormValues = {
  firstName: "",
  lastName: "",
  userType: "",
  gender: "",
  email: "",
  mobileNumber: "",
  address: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10}$/;

const LABEL = "block text-[12.5px] font-medium text-slate-700";
const CONTROL =
  "h-11 w-full rounded-xl bg-white px-3.5 text-[13.5px] focus:ring-2 focus:ring-[#116BF2] focus:outline-none";

const SELECTS = {
  userType: {
    label: "User Type",
    options: [["3", "Master Distributor"], ["4", "Distributor"], ["5", "Retailer"]],
  },
  gender: {
    label: "Gender",
    options: [["1", "Male"], ["2", "Female"]],
  },
};

export const LeadOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (field: Field, rawValue: string) => {
    const nextValue =
      field === "mobileNumber" ? rawValue.replace(/\D/g, "").slice(0, 10) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = (data: LeadFormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.firstName.trim()) next.firstName = "First name is required";
    if (!data.lastName.trim()) next.lastName = "Last name is required";
    if (!data.userType) next.userType = "Please select user type";
    if (!data.gender) next.gender = "Please select your gender";
    if (!EMAIL_REGEX.test(data.email.trim())) next.email = "Enter a valid email address";
    if (!MOBILE_REGEX.test(data.mobileNumber))
      next.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!data.address.trim()) next.address = "Address is required";
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await createLead(values);
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const renderError = (field: Field) =>
    errors[field] && <p className="mt-1 text-[11px] text-red-600">{errors[field]}</p>;

  const renderInput = (
    field: Field,
    label: string,
    placeholder: string,
    autoComplete: string,
    type = "text"
  ) => (
    <div>
      <label htmlFor={field} className={LABEL}>{label}</label>
      <input
        id={field}
        name={field}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={values[field]}
        onChange={(e) => handleFieldChange(field, e.target.value)}
        className={`mt-1.5 ${CONTROL} text-[#0F172A] placeholder:text-slate-400`}
      />
      {renderError(field)}
    </div>
  );

  const renderSelect = (field: keyof typeof SELECTS) => (
    <div>
      <label htmlFor={field} className={LABEL}>{SELECTS[field].label}</label>
      <div className="relative mt-1.5">
        <select
          id={field}
          name={field}
          value={values[field]}
          onChange={(e) => handleFieldChange(field, e.target.value)}
          className={`${CONTROL} appearance-none pr-9 ${
            values[field] ? "text-[#0F172A]" : "text-slate-400"
          }`}
        >
          <option value="" disabled>Select</option>
          {SELECTS[field].options.map(([value, text]) => (
            <option key={value} value={value} className="text-[#0F172A]">{text}</option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#00206D]"
          strokeWidth={2}
        />
      </div>
      {renderError(field)}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#00206D]">
      <div className="px-5 pt-6 sm:px-10 sm:pt-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-white/90 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          <span>Back</span>
        </button>
      </div>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        {isSubmitted ? (
          <section
            aria-live="polite"
            className="w-full max-w-[440px] rounded-2xl bg-[#F4F7FA] px-7 py-12 text-center shadow-2xl sm:px-10 sm:py-14"
          >
            <h1 className="font-display text-[22px] leading-[1.3] font-bold tracking-tight text-[#00206D] sm:text-[24px]">
              Your Lead has been generated successfully!
            </h1>
            <p className="mt-5 text-[15px] text-slate-600">Our team will contact you soon.</p>
          </section>
        ) : (
          <section className="w-full max-w-[460px] rounded-2xl bg-[#F4F7FA] p-6 shadow-2xl sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {renderInput("firstName", "First Name", "Enter first name", "given-name")}
                {renderInput("lastName", "Last Name", "Enter last name", "family-name")}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {renderSelect("userType")}
                {renderSelect("gender")}
              </div>
              {renderInput("email", "Email Address", "Enter email address", "email", "email")}

              <div>
                <label htmlFor="mobileNumber" className={LABEL}>Mobile number</label>
                <div className="mt-1.5 flex h-11 items-center rounded-xl bg-white focus-within:ring-2 focus-within:ring-[#116BF2]">
                  <span className="pl-3.5 text-[13.5px] font-medium text-[#0F172A]">+91</span>
                  <span aria-hidden="true" className="mx-2 h-5 w-px bg-slate-200" />
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Enter mobile number"
                    value={values.mobileNumber}
                    onChange={(e) => handleFieldChange("mobileNumber", e.target.value)}
                    className="h-11 w-full rounded-r-xl bg-transparent pr-3.5 pl-1.5 text-[13.5px] text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {renderError("mobileNumber")}
              </div>

              {renderInput("address", "Address", "Enter your address", "street-address")}

              {submitError && (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-[12px] text-red-700">
                  {submitError}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-[#00206D] text-[14px] font-semibold text-white transition-colors hover:bg-[#032B86] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Continue"}
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
};