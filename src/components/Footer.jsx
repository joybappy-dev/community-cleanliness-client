import React from "react";
import { Link } from "react-router";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo/Logo";

const Footer = () => {
  return (
    <footer className="bg-base-100 border-t border-base-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Logo></Logo>
            <p className="text-sm text-base-content/70">
              Building cleaner communities together through citizen action and collaboration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-base-content">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-base-content/70 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/all-issue" className="text-base-content/70 hover:text-primary transition-colors">
                  All Issues
                </Link>
              </li>
              <li>
                <Link to="/add-issue" className="text-base-content/70 hover:text-primary transition-colors">
                  Report Issue
                </Link>
              </li>
              <li>
                <Link to="/my-issue" className="text-base-content/70 hover:text-primary transition-colors">
                  My Issues
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-base-content">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-base-content/70">
                <MdEmail className="text-primary" size={18} />
                <span>info@greencity.com</span>
              </li>
              <li className="flex items-center gap-2 text-base-content/70">
                <MdPhone className="text-primary" size={18} />
                <span>+880 1234-567890</span>
              </li>
              <li className="flex items-center gap-2 text-base-content/70">
                <MdLocationOn className="text-primary" size={18} />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-base-content">Follow Us</h3>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost text-primary hover:bg-primary hover:text-white"
              >
                <FaFacebook size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost text-info hover:bg-info hover:text-white"
              >
                <FaXTwitter size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost text-error hover:bg-error hover:text-white"
              >
                <FaInstagram size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost text-secondary hover:bg-secondary hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-base-200 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-base-content/70">
            © {new Date().getFullYear()} GreenCity. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;