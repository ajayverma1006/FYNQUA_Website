import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { FynquaLogo } from "../common/FynquaLogo";
import { ServiceIcon } from "../common/ServiceIcon";
import { NAV_LINKS, SERVICE_NAV_ITEMS } from "../../data/landingData";

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const isServicesActive = pathname.startsWith("/services");

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDesktopDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          aria-label="Fynqua Home"
          onClick={() => setMobileOpen(false)}
        >
          <FynquaLogo variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => {
            if (item.to === "/services") {
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDesktopDropdownOpen(true)}
                  onMouseLeave={() => setDesktopDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={desktopDropdownOpen}
                    onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 py-2 text-[13.5px] font-medium transition-colors ${
                      isServicesActive || desktopDropdownOpen
                        ? "font-semibold text-[#00206D]"
                        : "text-slate-700 hover:text-[#00206D]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        desktopDropdownOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2}
                    />
                  </button>

                  {desktopDropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Services menu"
                      className="absolute top-full left-1/2 w-[280px] -translate-x-1/2 pt-2"
                    >
                      <div className="rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_18px_40px_-10px_rgba(0,32,109,0.16)]">
                        {SERVICE_NAV_ITEMS.map((service) => (
                          <NavLink
                            key={service.id}
                            to={service.href}
                            role="menuitem"
                            onClick={() => setDesktopDropdownOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                                isActive
                                  ? "bg-[#F4F7FA] text-[#00206D]"
                                  : "text-slate-700 hover:bg-[#F4F7FA] hover:text-[#00206D]"
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                    isActive
                                      ? "bg-[#116BF2] text-white"
                                      : "bg-[#F4F7FA] text-[#00206D]"
                                  }`}
                                >
                                  <ServiceIcon
                                    name={service.icon}
                                    className="h-4 w-4"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-[#00206D]">
                                    {service.label}
                                  </span>
                                </span>
                              </>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "font-semibold text-[#00206D]"
                      : "text-slate-700 hover:text-[#00206D]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            to="/auth/login"
            className="text-[13.5px] font-semibold text-[#00206D] transition-opacity hover:opacity-75"
          >
            Login
          </Link>
          {/* <Link
            to="/signup"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#00206D] px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#032B86]"
          >
            Sign Up
          </Link> */}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#00206D] hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer (Mobile-first) */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 pt-4 pb-6 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              if (item.to === "/services") {
                return (
                  <div key={item.to} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                        isServicesActive
                          ? "bg-[#F4F7FA] font-semibold text-[#00206D]"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={2}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3">
                        {SERVICE_NAV_ITEMS.map((service) => (
                          <NavLink
                            key={service.id}
                            to={service.href}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                                isActive
                                  ? "bg-[#F4F7FA] font-semibold text-[#00206D]"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-[#00206D]"
                              }`
                            }
                          >
                            <ServiceIcon
                              name={service.icon}
                              className="h-4 w-4 text-[#116BF2]"
                            />
                            <span>{service.label}</span>
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#F4F7FA] font-semibold text-[#00206D]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex h-11 items-center justify-center rounded-full border border-[#00206D]/20 text-[14px] font-semibold text-[#00206D]"
            >
              Login
            </Link>
            {/* <Link
              to="/signup"
              onClick={() => setMobileOpen(false)}
              className="flex h-11 items-center justify-center rounded-full bg-[#00206D] text-[14px] font-semibold text-white"
            >
              Sign Up
            </Link> */}
          </div>
        </div>
      )}
    </header>
  );
};
