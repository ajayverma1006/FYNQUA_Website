import React, { useState } from "react";
import { Link } from "react-router-dom";

type LoginMethod = "mobile" | "email";

const LoginPage: React.FC = () => {
  const [method, setMethod] = useState<LoginMethod>("mobile");

  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState("");

  const handleSendOtp = () => {
    if (method === "mobile") {
      if (mobile.length !== 10) {
        setMessage("Please enter a valid 10-digit mobile number.");
        return;
      }

      setMessage(
        "Demo OTP requested for your mobile number. No actual OTP was sent."
      );
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setMessage("Please enter a valid email address.");
        return;
      }

      setMessage(
        "Demo OTP requested for your email address. No actual OTP was sent."
      );
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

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

    setMessage("Login form submitted successfully!");
  };

  const changeMethod = (newMethod: LoginMethod) => {
    setMethod(newMethod);
    setMessage("");
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#f5f6fa] font-sans text-[#111827] md:h-dvh md:min-h-0 md:flex-row md:overflow-hidden">

      {/* LEFT BLUE WELCOME SECTION */}

      <section className="relative hidden min-h-0 w-full flex-col overflow-hidden bg-[#062565] px-6 py-6 text-white sm:px-8 md:flex md:w-[39%] md:px-[clamp(24px,3vw,48px)] md:py-[clamp(20px,3vh,36px)] lg:px-10">

        {/* Logo */}

        <div className="shrink-0 text-[clamp(22px,2vw,32px)] font-medium leading-tight">
          Namastey.
        </div>

        {/* Welcome text */}

        <div className="mt-[clamp(32px,7vh,80px)] shrink-0">

          <p className="mb-[clamp(12px,2vh,22px)] text-[clamp(8px,0.65vw,11px)] tracking-[2px] text-blue-100">
            YOUR NEXT CHAPTER AWAITS
          </p>

          <h1 className="text-[clamp(26px,3vw,48px)] font-normal leading-[1.15] tracking-[-0.5px]">
            A familiar place.
            <br />
            A fresh start.
          </h1>

          <p className="mt-[clamp(12px,2vh,20px)] text-[clamp(10px,0.85vw,14px)] leading-[1.6] text-blue-100">
            Good to see you again.
            <br />
            Let's get you right where you belong.
          </p>

        </div>

        {/* DECORATIVE CIRCLES

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-3">

          <div className="w-full max-w-[min(100%,340px)]">

            <svg
              viewBox="0 0 394 430"
              className="block h-auto w-full"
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

          </div> */}

        {/* Decorative Circles */}
        <div className="relative mx-auto my-auto flex min-h-0 w-full max-w-[270px] shrink items-center justify-center">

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

        {/* FOOTER */}

        <p className="shrink-0 pt-2 text-[clamp(7px,0.55vw,9px)] tracking-[0.5px] text-blue-100">
          THOUGHTFULLY SIMPLE. ALWAYS YOURS.
        </p>

      </section>

      {/* RIGHT LOGIN SECTION */}

      <section className="flex min-h-dvh w-full flex-col bg-[#f5f6fa] px-5 py-5 sm:px-8 md:min-h-0 md:h-full md:w-[61%] md:overflow-y-auto md:px-[clamp(24px,4vw,64px)] md:py-[clamp(16px,2.5vh,28px)]">

        {/* TOP RIGHT LINK */}

        <div className="flex shrink-0 justify-end gap-1 text-[10px] text-[#737987] sm:text-[11px]">

          <span>New here?</span>

          <Link
            to="/signup"
            className="font-semibold text-[#0755bc] hover:underline"
          >
            Create an account
          </Link>

        </div>

        {/* LOGIN FORM */}

        <div className="mx-auto my-auto w-full max-w-[445px] py-8 md:py-[clamp(16px,2vh,24px)]">

          <p className="mb-2 text-[10px] font-bold tracking-[1px] text-[#062565]">
            WELCOME BACK
          </p>

          <h2 className="mb-2 text-[clamp(24px,2.2vw,32px)] font-medium leading-tight tracking-[-0.6px]">
            Log in to your account
          </h2>

          <p className="mb-5 text-[12px] text-[#858995] sm:text-[13px]">
            Your number. A quick code. You're in.
          </p>

          <form onSubmit={handleSubmit}>

            {/* MOBILE / EMAIL OPTIONS */}

            <div className="mb-4">

              {/* SELECT LOGIN METHOD */}

              <div className="mb-3 flex gap-6 border-b border-[#e1e4eb]">

                <button
                  type="button"
                  onClick={() => changeMethod("mobile")}
                  className={`border-b-2 px-1 pb-2 text-[12px] transition ${
                    method === "mobile"
                      ? "border-[#062565] font-semibold text-[#062565]"
                      : "border-transparent text-[#858995]"
                  }`}
                >
                  Mobile number
                </button>

                <button
                  type="button"
                  onClick={() => changeMethod("email")}
                  className={`border-b-2 px-1 pb-2 text-[12px] transition ${
                    method === "email"
                      ? "border-[#062565] font-semibold text-[#062565]"
                      : "border-transparent text-[#858995]"
                  }`}
                >
                  Email address
                </button>

              </div>

              {/* MOBILE NUMBER OR EMAIL INPUT */}

              <div className="mb-2 flex items-center justify-between">

                <label
                  htmlFor="login-contact"
                  className="text-[11px] text-[#252a35]"
                >
                  {method === "mobile"
                    ? "Mobile number"
                    : "Email address"}
                </label>

                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-[11px] font-semibold text-[#0755bc] hover:underline"
                >
                  Send OTP
                </button>

              </div>

              {method === "mobile" ? (

                <div className="flex h-[42px] items-center overflow-hidden rounded-md border border-[#e1e4eb] bg-white focus-within:border-[#155ac1]">

                  <select
                    aria-label="Country code"
                    defaultValue="+91"
                    className="h-full w-[65px] shrink-0 border-0 bg-white px-2 text-[11px] text-[#555b66] outline-none"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>

                  <div className="h-5 w-px shrink-0 bg-[#e1e4eb]" />

                  <input
                    id="login-contact"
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
                    className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-[12px] outline-none"
                    required
                  />

                </div>

              ) : (

                <input
                  id="login-contact"
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-[42px] w-full rounded-md border border-[#e1e4eb] bg-white px-3 text-[12px] outline-none focus:border-[#155ac1]"
                  required
                />

              )}

              <p className="mt-2 text-[10px] text-[#858995]">
                {method === "mobile"
                  ? "We'll send a one-time password by SMS."
                  : "We'll send a one-time password to your email."}
              </p>

            </div>

            {/* OTP INPUTS */}

            <div className="mb-4">

              <label className="mb-2 block text-[11px] text-[#252a35]">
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
                    className="h-[42px] min-w-0 flex-1 rounded-md border border-[#e1e4eb] bg-white text-center text-[14px] font-semibold outline-none focus:border-[#155ac1]"
                  />
                ))}

              </div>

              <p className="mt-2 text-[10px] text-[#858995]">
                Request a code, then enter the 6 digits above.
              </p>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="h-[44px] w-full rounded-[7px] bg-[#062565] text-[12px] font-semibold text-white transition hover:bg-[#0a367f]"
            >
              Log in
            </button>

            {message && (
              <p
                className="mt-3 text-[11px] leading-relaxed text-[#0755bc]"
                role="status"
              >
                {message}
              </p>
            )}

          </form>

          {/* OR DIVIDER */}

          <div className="my-4 flex items-center gap-3">

            <span className="h-px flex-1 bg-[#e5e7eb]" />

            <p className="whitespace-nowrap text-[10px] text-[#858995]">
              or continue with
            </p>

            <span className="h-px flex-1 bg-[#e5e7eb]" />

          </div>

          {/* SOCIAL LOGIN BUTTONS */}

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() =>
                setMessage("Google login is not connected yet.")
              }
              className="flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[7px] border border-[#edf0f5] bg-white text-[12px] text-[#343944] hover:bg-[#f0f3f9]"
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
              className="flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[7px] border border-[#edf0f5] bg-white text-[12px] text-[#343944] hover:bg-[#f0f3f9]"
            >

              <span className="flex h-[15px] w-[15px] items-center justify-center rounded-full bg-[#1877f2] text-[12px] font-bold text-white">
                f
              </span>

              Facebook

            </button>

          </div>

        </div>

        {/* FOOTER */}

        <div className="mt-auto flex shrink-0 items-center justify-between pt-4 text-[10px] text-[#858995]">

          <span>© 2026 hello.</span>

          <div className="flex gap-4">

            <Link to="/privacy" className="hover:underline">
              Privacy
            </Link>

            <Link to="/terms" className="hover:underline">
              Terms
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default LoginPage;