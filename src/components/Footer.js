import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaMapPin } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-stone-50 text-stone-900 relative border-t border-stone-200">
      {/* Top Section: Copyright, Book a Call, Nav Links, Contact */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Brand + Copyright */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black italic font-bebas tracking-tight leading-none text-[#FF4D00] bg-[#1c1c1c] px-3 py-1 rounded-none">
                syed syab.
              </span>
            </div>
            <p className="text-sm font-bebas font-normal lowercase tracking-tight leading-none text-[#FF4D00] bg-[#1c1c1c] px-2 py-1 rounded-none inline-block">
              © {year} syed syab ahmad
            </p>
            <a
              href="https://calendly.com/syedsyab/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-stone-900 text-white font-bold rounded-lg text-sm font-handwriting w-fit hover:bg-stone-800 transition-colors shadow-lg hover:shadow-none"
            >
              Book a Call
            </a>
          </div>

          {/* Center: Navigation */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="text-xs font-medium text-stone-500 font-handwriting uppercase tracking-widest">Navigate</p>
            {[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Experience", href: "/experience" }, { label: "Projects", href: "/projects" }, { label: "Blogs", href: "/blogs" }, { label: "Services", href: "/services" }, { label: "Contact", href: "/contact" }].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-handwriting text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Contact */}
          <div className="lg:col-span-4 flex flex-col gap-3 text-right lg:text-right">
            <p className="text-xs font-medium text-stone-500 font-handwriting uppercase tracking-widest">Contact</p>
            <a
              href="mailto:syedsyabahmadshah@gmail.com"
              className="flex items-baseline gap-2 font-handwriting text-sm text-stone-500 hover:text-stone-900 transition-colors"
            >
              <FaEnvelope size={14} className="text-stone-400" />
              <span>syedsyabahmadshah@gmail.com</span>
            </a>
            <div className="flex items-baseline gap-2 font-handwriting text-sm text-stone-500">
              <FaMapPin size={14} className="text-stone-400 mt-0.5" />
              <span>Riyadh, Saudi Arabia</span>
            </div>
            <div className="flex items-center justify-end gap-3 mt-4">
              <a
                href="https://www.linkedin.com/in/syedsyab/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-stone-900 transition-colors"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://github.com/syabahmad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-stone-900 transition-colors"
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="border-t border-stone-200" />
      </div>

      {/* Bottom Section: Big Logo + Availability */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Huge Name */}
          <div>
            <h1 className="text-7xl sm:text-8xl md:text-9xl font-black italic font-heading leading-[0.85] text-[#FF4D00] bg-[#1c1c1c] px-6 sm:px-10 py-3 sm:py-5 rounded-none inline-block -skew-x-6">
              syed syab.
            </h1>
            <p className="text-xs sm:text-sm font-handwriting tracking-[0.3em] uppercase text-stone-500 mt-4">
              AI Engineer & Full-Stack Developer
            </p>
          </div>

          {/* Availability */}
          <div className="flex-shrink-0 text-right">
            <p className="text-xs font-handwriting text-stone-500 tracking-wider uppercase mb-2">Available</p>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">Sun — Thu</p>
              <p className="text-lg font-bold font-heading text-stone-900">9am — 6pm</p>
              <p className="text-xs font-handwriting text-stone-500 mt-1">Arabia Standard Time</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
