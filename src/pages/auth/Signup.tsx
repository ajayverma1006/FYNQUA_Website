import React, { useState } from "react";

type SignupMethod = "mobile" | "email";

const Signup: React.FC = () => {
  const [method, setMethod] = useState<SignupMethod>("mobile");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState("");

  const handleSendOtp = () => {
    if (method === "mobile" && mobile.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (
      method === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Demo OTP requested. No actual OTP was sent.");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      setMessage("Please enter your first and last name.");
      return;
    }

    if (method === "mobile" && mobile.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (
      method === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (otp.join("") !== "123456") {
      setMessage("For this demo, enter OTP 123456.");
      return;
    }

    setMessage("Signup form submitted successfully!");
  };

  const changeMethod = (newMethod: SignupMethod) => {
    setMethod(newMethod);
    setMessage("");
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f5f6fa] font-sans text-gray-900 md:h-screen md:min-h-0 md:flex-row md:overflow-hidden">

      {/* LEFT BLUE PANEL */}

      <section className="relative hidden min-h-0 w-full flex-col overflow-hidden bg-[#062565] px-6 py-5 text-white md:flex md:h-full md:w-[40%] md:px-7 lg:px-10 lg:py-6">

        {/* Logo */}

        <div className="shrink-0 text-[clamp(22px,2vw,32px)] font-medium leading-tight">
          Namastey.
        </div>

        {/* Welcome Text */}

        <div className="mt-[clamp(24px,7vh,112px)] shrink-0">

          <p className="mb-4 text-[9px] tracking-[2px] text-blue-100">
            A NEW CHAPTER STARTS HERE
          </p>

          {/* <h1 className="text-[clamp(28px,3.6vw,64px)] font-normal leading-[1.12] tracking-normal"> */}
          <h1 className="text-[clamp(26px,3vw,48px)] font-normal leading-[1.15] tracking-[-0.5px]">
            A small step is.
            <br />
            A fresh start.
          </h1>

          <p className="mt-3 text-[clamp(10px,1vw,13px)] leading-relaxed text-blue-100">
            Your account is just a few details away.
          </p>

        </div>

        {/* Decorative Circles */}

        <div className="relative mx-auto my-auto flex min-h-0 w-full max-w-[393px] shrink items-center justify-center">

          <svg
            viewBox="0 0 394 430"
            className="block h-auto max-h-[38vh] w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >

            <rect
              x="0.5"
              y="0.5"
              width="393"
              height="429"
              rx="196.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <rect
              x="23.5"
              y="27.5"
              width="347"
              height="397"
              rx="173.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <rect
              x="46.5"
              y="54.5"
              width="301"
              height="365"
              rx="150.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <rect
              x="69.5"
              y="81.5"
              width="255"
              height="333"
              rx="127.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <rect
              x="92.5"
              y="108.5"
              width="209"
              height="301"
              rx="104.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <rect
              x="115.5"
              y="135.5"
              width="163"
              height="269"
              rx="81.5"
              stroke="#F5F7FA"
              strokeOpacity="0.55"
            />

            <circle
              cx="197"
              cy="212"
              r="21"
              fill="#E2E8F0"
            />

          </svg>

        </div>

        {/* Left Panel Footer */}

        <p className="mt-auto shrink-0 pt-3 text-[7px] tracking-wide text-blue-100">
          THOUGHTFULLY SIMPLE. ALWAYS YOURS.
        </p>

      </section>

      {/* RIGHT SIGNUP PANEL */}

      <section className="flex min-h-screen w-full flex-col bg-[#f5f6fa] px-5 py-5 sm:px-8 md:h-full md:min-h-0 md:w-[60%] md:overflow-y-auto md:px-8 lg:px-12">

        {/* Login Link */}

        <div className="flex shrink-0 justify-end gap-1.5 text-[10px] text-gray-500">

          <span>Already a member?</span>

          <a
            href="/login"
            className="font-semibold text-blue-700 hover:underline"
          >
            Login
          </a>

        </div>

        {/* Signup Form */}

        <div className="mx-auto my-auto w-full max-w-[445px] py-5 sm:py-6">

          <p className="mb-2 text-[10px] font-bold tracking-wide text-[#062565]">
            Get Started
          </p>

          <h2 className="mb-2 text-[clamp(20px,2.2vw,30px)] font-medium tracking-tight">
            Create your account
          </h2>

          <p className="mb-5 text-xs text-gray-500">
            A few details and you&apos;re right there.
          </p>

          {/* Mobile or Email Selection */}

          <div className="mb-4 flex border-b border-gray-200">

            <button
              type="button"
              onClick={() => changeMethod("mobile")}
              className={`flex-1 border-b-2 py-2.5 text-xs transition ${
                method === "mobile"
                  ? "border-[#062565] font-semibold text-[#062565]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Mobile number
            </button>

            <button
              type="button"
              onClick={() => changeMethod("email")}
              className={`flex-1 border-b-2 py-2.5 text-xs transition ${
                method === "email"
                  ? "border-[#062565] font-semibold text-[#062565]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Email address
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            {/* First Name and Last Name */}

            <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-[10px] text-gray-700"
                >
                  First name
                </label>

                <input
                  id="firstName"
                  type="text"
                  placeholder="e.g. Alex"
                  value={firstName}
                  onChange={(event) =>
                    setFirstName(event.target.value)
                  }
                  required
                  className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-xs outline-none transition focus:border-blue-500"
                />

              </div>

              <div>

                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-[10px] text-gray-700"
                >
                  Last name
                </label>

                <input
                  id="lastName"
                  type="text"
                  placeholder="e.g. Morgan"
                  value={lastName}
                  onChange={(event) =>
                    setLastName(event.target.value)
                  }
                  required
                  className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-xs outline-none transition focus:border-blue-500"
                />

              </div>

            </div>

            {/* Mobile Number or Email */}

            <div className="mb-3">

              <div className="mb-1.5 flex items-center justify-between">

                <label
                  htmlFor="contact"
                  className="text-[10px] text-gray-700"
                >
                  {method === "mobile"
                    ? "Mobile number"
                    : "Email address"}
                </label>

                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-[10px] font-semibold text-blue-700 hover:underline"
                >
                  Send OTP
                </button>

              </div>

              {method === "mobile" ? (

                <div className="flex h-10 overflow-hidden rounded-md border border-gray-200 bg-white focus-within:border-blue-500">

                  <select
                    aria-label="Country code"
                    defaultValue="+91"
                    className="w-[70px] shrink-0 border-r border-gray-100 bg-white px-2 text-xs outline-none"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>

                  <input
                    id="contact"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter mobile number"
                    value={mobile}
                    maxLength={10}
                    onChange={(event) =>
                      setMobile(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10)
                      )
                    }
                    required
                    className="min-w-0 flex-1 px-3 text-xs outline-none"
                  />

                </div>

              ) : (

                <input
                  id="contact"
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                  className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-xs outline-none focus:border-blue-500"
                />

              )}

              <p className="mt-1.5 text-[9px] text-gray-500">
                {method === "mobile"
                  ? "We'll send a one-time password by SMS."
                  : "We'll send a one-time password to your email."}
              </p>

            </div>

            {/* OTP Input */}

            <div className="mb-4">

              <label className="mb-1.5 block text-[10px] text-gray-700">
                One-time password (OTP)
              </label>

              <div className="flex gap-2">

                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${index + 1}`}
                    value={digit}
                    onChange={(event) =>
                      handleOtpChange(index, event.target.value)
                    }
                    className="h-10 min-w-0 flex-1 rounded-md border border-gray-200 bg-white text-center text-sm font-semibold outline-none focus:border-blue-500"
                  />
                ))}

              </div>

              <p className="mt-1.5 text-[9px] text-gray-500">
                Request a code, then enter the 6 digits above.
              </p>

            </div>

            {/* Create Account Button */}

            <button
              type="submit"
              className="h-11 w-full rounded-md bg-[#062565] text-xs font-semibold text-white transition hover:bg-blue-900"
            >
              Create account
            </button>

            {message && (
              <p
                role="status"
                className="mt-3 text-xs text-blue-700"
              >
                {message}
              </p>
            )}

          </form>

          {/* OR Divider */}

          <div className="my-4 flex items-center gap-3">

            <span className="h-px flex-1 bg-gray-200" />

            <p className="whitespace-nowrap text-[10px] text-gray-500">
              or continue with
            </p>

            <span className="h-px flex-1 bg-gray-200" />

          </div>

          {/* Social Login Buttons */}

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() =>
                setMessage("Google login is not connected yet.")
              }
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-gray-100 bg-white text-xs transition hover:bg-gray-50"
            >

              <span className="bg-[conic-gradient(from_-45deg,#EA4335_0deg_90deg,#4285F4_90deg_180deg,#34A853_180deg_270deg,#FBBC05_270deg_360deg)] bg-clip-text font-bold text-transparent">
                G
              </span>

              Google

            </button>

            <button
              type="button"
              onClick={() =>
                setMessage("Facebook login is not connected yet.")
              }
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-gray-100 bg-white text-xs transition hover:bg-gray-50"
            >

              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                f
              </span>

              Facebook

            </button>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-auto flex shrink-0 items-center justify-between pt-3 text-[9px] text-gray-500">

          <span>© 2026 hello.</span>

          <div className="flex gap-4">

            <a href="/privacy" className="hover:underline">
              Privacy
            </a>

            <a href="/terms" className="hover:underline">
              Terms
            </a>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Signup;