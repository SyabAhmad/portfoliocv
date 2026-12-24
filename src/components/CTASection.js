import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTASection = ({ heading, subheading, calText = "Book a Free Call", contactText = "Send a Message" }) => {
  return (
    <section className="relative bg-white border-y border-stone-200 overflow-hidden">
      {/* Decorative grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full" style={{ backgroundImage: "linear-gradient(to right, #0000000a 1px, transparent 1px), linear-gradient(to bottom, #0000000a 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block mb-6"
        >
          <span className="text-xs font-medium text-stone-500 font-bebas uppercase tracking-widest">
            New projects welcome
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 font-heading mb-8 leading-tight"
        >
          {heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-stone-500 font-handwriting text-lg sm:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          {subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6"
        >
          <a
            href="https://calendly.com/syedsyab/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-stone-900 text-white font-bold rounded-full text-base font-heading inline-flex items-center justify-center gap-2 hover:bg-stone-800 hover:shadow-lg transition-all overflow-hidden"
          >
            <span className="relative z-10">{calText}</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          <Link
            to="/contact"
            className="px-8 py-4 border border-stone-300 text-stone-700 font-bold rounded-full text-base font-heading inline-flex items-center justify-center hover:bg-stone-100 hover:border-stone-400 transition-all group"
          >
            {contactText}
            <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
