import React from "react";
import { motion } from "framer-motion";

/**
 * Hand-drawn SVG accents for the doodle design system.
 * Every piece inherits `currentColor`, so tint it with a Tailwind text-* class.
 */

export const DoodleUnderline = ({ className = "w-40 h-3 text-[#49b6e5]" }) => (
  <svg
    className={className}
    viewBox="0 0 120 10"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <motion.path
      d="M2 6.5C18 3 30 8.5 46 5.5S74 2.5 92 6s18 1 26-1.5"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    />
  </svg>
);

export const DoodleCircle = ({ className = "text-[#49b6e5]" }) => (
  <svg
    className={className}
    viewBox="0 0 200 60"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M104 4C52 1 10 13 7 30c-3 18 44 27 94 25 50-2 92-12 91-28C191 11 141 3 84 4"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleArrow = ({ className = "w-16 h-10 text-[#49b6e5]" }) => (
  <svg className={className} viewBox="0 0 80 48" fill="none" aria-hidden="true">
    <path
      d="M4 42C24 36 44 26 57 12"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M57 12l-14-3M57 12l-4 13"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleStar = ({ className = "w-5 h-5 text-[#49b6e5]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.5c.6 5 3 8.4 9.5 9.5-6.5 1.1-8.9 4.5-9.5 9.5-.6-5-3-8.4-9.5-9.5 6.5-1.1 8.9-4.5 9.5-9.5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const Squiggle = ({ className = "w-24 h-3 text-[#49b6e5]" }) => (
  <svg
    className={className}
    viewBox="0 0 100 12"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M2 8c8-6 16 6 24 0s16 6 24 0 16-6 24 0 16-6 24 0"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleCloud = ({ className = "w-24 h-12 text-[#49b6e5]" }) => (
  <svg className={className} viewBox="0 0 96 48" fill="none" aria-hidden="true">
    <path
      d="M20 39c-9 0-16-5-16-12S11 14 19 15C21 7 28 2 36 2c9 0 16 6 17 14 2-1 4-1 6-1 7 0 13 5 13 12s-7 12-15 12H20Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleSun = ({ className = "w-14 h-14 text-amber-400" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path
      d="M32 20c7 0 12 5 12 12s-5 12-12 12-12-5-12-12 5-12 12-12Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M32 6v9M32 49v9M6 32h9M49 32h9M13 13l7 7M44 44l7 7M51 13l-7 7M20 44l-7 7"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleMountains = ({ className = "w-full h-64 text-[#263d5b]" }) => (
  <svg
    className={className}
    viewBox="0 0 1200 300"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    {/* distant range */}
    <path
      d="M0 300V268l118-72 92 48 110-78 108 62 118-88 112 74 122-58 96 52 118-76 104 66 92-44V300"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      opacity="0.45"
    />
    {/* near range */}
    <path
      d="M0 300v-62l84-96 96 78 118-124 106 98 138-142 118 118 148-92 98 72 120-62 92 58 72-38V300"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* snow cap on the tallest peak */}
    <path
      d="M542 52l-26 30 9-4 8 10 8-11 9 8 8-12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      opacity="0.6"
    />
    {/* ground squiggle */}
    <path
      d="M0 296c40 6 80-6 120 0s80-6 120 0 80 6 120 0 80-6 120 0 80 6 120 0 80-6 120 0 80 6 120 0 80-6 120 0 80 6 120 0 80-6 120 0"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

export const DoodleBirds = ({ className = "w-20 h-8 text-[#263d5b]" }) => (
  <svg className={className} viewBox="0 0 80 32" fill="none" aria-hidden="true">
    <path
      d="M2 20c4-7 8-7 12 0 4-7 8-7 12 0"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M38 8c3-5 6-5 9 0 3-5 6-5 9 0"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M56 22c2-4 5-4 7 0 2-4 5-4 7 0"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodlePaperPlane = ({ className = "w-16 h-12 text-[#263d5b]" }) => (
  <svg className={className} viewBox="0 0 64 48" fill="none" aria-hidden="true">
    <path
      d="M2 30c12-4 24-10 36-22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="4 5"
      opacity="0.7"
    />
    <path
      d="M61 6 24 20l10 8 27-22Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <path
      d="M61 6 34 28l2 14 8-14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleRainbow = ({ className = "w-72 h-36 text-[#49b6e5]" }) => (
  <svg
    className={className}
    viewBox="0 0 200 100"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M4 96C4 44 48 6 100 6s96 38 96 90"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M24 96c0-40 34-70 76-70s76 30 76 70"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

export const DoodleKite = ({ className = "w-14 h-28 text-[#49b6e5]" }) => (
  <svg className={className} viewBox="0 0 56 112" fill="none" aria-hidden="true">
    <path
      d="M28 2 4 38l24 26 24-26L28 2Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M28 2v62M4 38h48"
      stroke="currentColor"
      strokeWidth="1.5"
      opacity="0.6"
    />
    <path
      d="M28 64c-10 10 8 14-2 24s8 14-2 22"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const DoodleGrass = ({ className = "w-full h-16 text-[#263d5b]" }) => (
  <svg
    className={className}
    viewBox="0 0 1200 80"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M60 80c-4-14-10-24-18-32M60 80c2-16 8-26 16-34M60 80c0-10 0-20 2-28
         M220 80c-4-14-10-24-18-32M220 80c2-16 8-26 16-34
         M380 80c-6-16-12-26-22-34M380 80c2-14 8-26 18-34M380 80c0-10-2-18-4-26
         M540 80c-4-14-10-24-18-32M540 80c2-16 8-26 16-34M540 80c0-10 0-20 2-28
         M700 80c-6-16-12-26-22-34M700 80c2-14 8-26 18-34
         M860 80c-4-14-10-24-18-32M860 80c2-16 8-26 16-34M860 80c0-10 0-20 2-28
         M1020 80c-6-16-12-26-22-34M1020 80c2-14 8-26 18-34
         M1160 80c-4-14-10-24-18-32M1160 80c2-16 8-26 16-34"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M140 80v-22M140 60l-5-5M140 60l5-5M140 60l-5 5M140 60l5 5M460 80v-18M460 64l-4-4M460 64l4-4M460 64l-4 4M460 64l4 4M780 80v-22M780 60l-5-5M780 60l5-5M780 60l-5 5M780 60l5 5M1100 80v-18M1100 64l-4-4M1100 64l4-4M1100 64l-4 4M1100 64l4 4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
