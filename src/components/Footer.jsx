import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-primary text-white p-10">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Site Info */}
          <div>
            <h2 className="text-2xl font-bold text-primary">FixMyCity</h2>
            <p className="mt-3 text-sm text-gray-400">
              FixMyCity helps communities report and track environmental issues
              to make neighborhoods cleaner and greener.
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Report Issue
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  My Issues
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <div className="flex flex-col justify-center md:items-end text-sm text-gray-400">
            <p>© 2025 FixMyCity. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
