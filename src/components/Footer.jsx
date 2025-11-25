import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {

  const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 5.016 3.655 9.177 8.438 9.879V15.42H8.381V12h2.057V9.325c0-2.035 1.203-3.15 3.09-3.15.882 0 1.637.065 1.861.094v2.146h-1.275c-1.002 0-1.2.476-1.2 1.173V12h2.51l-.407 3.42H13.62V21.88C18.344 21.17 22 17.016 22 12c0-5.523-4.477-10-10-10z"/></svg>;
  const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.254 6.322a8.038 8.038 0 01-2.327.637 4.02 4.02 0 001.76-2.235 8.034 8.034 0 01-2.573.985 4.013 4.013 0 00-6.83 3.66A11.41 11.41 0 013.39 4.75a4.01 4.01 0 001.24 5.35A4.008 4.008 0 013.4 9.54v.05A4.01 4.01 0 006.6 13.56a4.032 4.032 0 01-1.815.07 4.015 4.015 0 003.743 2.783A8.04 8.04 0 012 18.06a11.334 11.334 0 006.158 1.8h.01c7.29 0 11.27-6.04 11.27-11.27V9.16a7.712 7.712 0 002.012-2.316l-.004-.522z"/></svg>;
  const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.843 2.5a.77.77 0 01.77.77V7.1a5.61 5.61 0 00-1.125-.138c-1.802-.27-3.69-.27-5.492 0a5.61 5.61 0 00-1.125.138V5.27a.77.77 0 01.77-.77h8.102zM12 9.42c-2.457 0-4.444 1.987-4.444 4.444s1.987 4.444 4.444 4.444 4.444-1.987 4.444-4.444-1.987-4.444-4.444-4.444zm4.237 3.943a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>;

  const companyLinks = [
    { name: "About Us", to: "/about" },
    { name: "Careers", to: "/careers" },
    { name: "Blog", to: "/blog" },
    { name: "Sitemap", to: "/sitemap" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", to: "/privacy" },
    { name: "Terms of Service", to: "/terms" },
    { name: "Refund Policy", to: "/refund" },
  ];

  const helpLinks = [
    { name: "Support Center", to: "/support" },
    { name: "FAQ", to: "/faq" },
    { name: "Track Order", to: "/track-order" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: <FacebookIcon />, href: "#" },
    { name: "Twitter", icon: <TwitterIcon />, href: "#" },
    { name: "Instagram", icon: <InstagramIcon />, href: "#" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950/95 border-t border-slate-800 mt-16 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="bg-accent px-3 py-1 rounded-xl text-slate-900 font-black text-lg">
                R
              </span>
              <div className="font-extrabold text-xl tracking-tight text-white">
                Raynott Decmart
              </div>
            </Link>
            <p className="text-xs text-slate-400 max-w-xs">
              Your daily smart shopping hub for the best deals and quality products.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="text-slate-500 hover:text-accent transition duration-200"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-xs text-slate-400 hover:text-accent transition duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Help Center
            </h3>
            <ul className="space-y-2">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-xs text-slate-400 hover:text-accent transition duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-xs text-slate-400 hover:text-accent transition duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1 space-y-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="text-xs text-slate-400">
              Subscribe to get 10% off your first order.
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full text-xs p-2.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-200 focus:ring-accent focus:border-accent"
              />
              <button
                type="submit"
                className="w-full text-xs bg-green-500 text-slate-900 font-bold px-3 py-2 rounded-lg hover:bg-orange-500 transition duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <div className="text-center sm:text-left mb-2 sm:mb-0">
            © {currentYear} Raynott Decmart. All rights reserved.
          </div>
          <div className="flex gap-4">
            <span aria-label="Visa">💳</span>
            <span aria-label="Mastercard">💳</span>
            <span aria-label="PayPal">💸</span>
            <span aria-label="Amex">💳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;