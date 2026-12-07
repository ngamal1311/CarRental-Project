import{Link} from "react-router-dom";
import { useEffect, useState } from "react";
import WebFont from "webfontloader";
import { useLocation } from "react-router-dom";

import websiteLogo from "../resources/websiteLogo.png";
import CallIcon from "../resources/CallIcon.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    WebFont.load({
      google: {
        families: ["Inter:400,500,600,700"],
      },
    });
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Vehicles", to: "/vehicles" },
    { name: "About Us", to: "/about" },
    { name: "Contact Us", to: "/contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="relative z-40 w-full bg-white text-black font-inter">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">

          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2"
          >
            <img
              src={websiteLogo}
              alt="Car Rental logo"
              className="h-10 w-10 object-contain"
            />

            <span className="whitespace-nowrap text-lg font-bold sm:text-xl">
              Car Rental
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-8">
              {navLinks.map((link) => (
                <li key={link.name} className={location.pathname === link.to ? "text-blue-600" : ""}>
                  <Link
                    to={link.to}
                    className="whitespace-nowrap text-sm font-medium transition-colors hover:text-blue-600 lg:text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact - Desktop */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <img
              src={CallIcon}
              alt=""
              className="h-8 w-8 object-contain"
            />

            <div className="flex flex-col">
              <p className="text-xs font-normal text-gray-500">
                Need help?
              </p>
              <a
                href="tel:+9962471680"
                className="whitespace-nowrap text-sm font-bold"
              >
                +996 247-1680
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-sidebar"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-2xl transition hover:bg-gray-100 md:hidden"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${
          isMenuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        id="mobile-sidebar"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[min(85vw,320px)] flex-col bg-white p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-5">
          <div className="flex items-center gap-2">
            <img
              src={websiteLogo}
              alt=""
              className="h-9 w-9 object-contain"
            />
            <span className="text-lg font-bold">Car Rental</span>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-3xl text-gray-600 transition hover:bg-gray-100 hover:text-black"
          >
            ×
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="mt-6 flex-1">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className={`block rounded-lg px-4 py-3 font-medium transition hover:bg-gray-100 hover:text-blue-600 ${
                    location.pathname === link.to ? "text-blue-600" : ""
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Contact */}
        <div className="flex items-center gap-3 border-t border-gray-200 pt-5">
          <img
            src={CallIcon}
            alt=""
            className="h-9 w-9 object-contain"
          />

          <div>
            <p className="text-sm text-gray-500">Need help?</p>
            <a
              href="tel:+9962471680"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="font-bold"
            >
              +996 247-1680
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
