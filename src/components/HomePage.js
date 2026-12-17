import React, { useState } from "react";
import { motion } from "framer-motion";
import SEO from "./SEO";
import CTASection from "./CTASection";
import MoneyAnimation from "./MoneyAnimation";
import GitistaCard, { GitistaBadge } from "./GitistaRank";
import recommendations from "../data/recommendationsData";
import { DoodleBirds, DoodleCircle, DoodleCloud, DoodleGrass, DoodleKite, DoodlePaperPlane, DoodleRainbow, DoodleStar, DoodleSun, DoodleUnderline, Squiggle } from "./Doodle";

let allProjects = [];
try {
  allProjects = require("../data/projectsData").default || [];
} catch (error) {
  allProjects = [];
}

const FAQ_DATA = [
  {
    question: "How fast can you start on a project?",
    answer: "I can kick off within 48 hours of our call. For most projects, you'll see a working prototype within the first week. I believe in rapid delivery with regular demos so you're always in the loop.",
  },
  {
    question: "What's your development process?",
    answer: "I start with understanding your business goal, then build an MVP to validate the idea fast. From there, I iterate based on your feedback. You'll get regular updates, live demos, and access to the codebase from day one.",
  },
  {
    question: "Do you work with startups only?",
    answer: "I work with anyone who needs software built — startups, SMEs, agencies, or enterprises. Whether you're validating an idea or scaling an existing product, I adapt to your pace and requirements.",
  },
  {
    question: "What if you're not satisfied with the work?",
    answer: "I offer a probation period where if we're not a good fit, you can walk away. My goal is to build things that work and make you money — not just collect payment.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes. I offer maintenance packages for ongoing support, bug fixes, and feature additions. Most clients stay with me for months or years because things just work.",
  },
];

const FEATURED_TITLES = ["MenteE Embed Models", "Req2Ops", "StitchPoint", "AI Voice Agent", "KSA Jobs 24"];
const featuredProjects = FEATURED_TITLES.map(title => allProjects.find(p => p.title === title)).filter(Boolean);

const TestimonialCard = ({ rec }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white doodle-border doodle-shadow-sm-blue p-6 flex flex-col h-full"
  >
    <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-6 flex-1">
      "{rec.text}"
    </p>
      <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
      <div className="w-10 h-10 bg-stone-800 flex items-center justify-center shadow-sm" />
      <div>
        <p className="font-bold text-stone-900 font-handwriting text-sm">{rec.recommender}</p>
        <p className="text-stone-500 font-handwriting text-xs">{rec.designation}</p>
      </div>
    </div>
  </motion.div>
);

const FAQItem = ({ item, index, isOpen, toggleOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="border-b border-stone-200 last:border-0"
  >
    <button
      onClick={toggleOpen}
      className="w-full flex items-center justify-between py-5 text-left"
    >
      <span className="font-bold text-stone-900 font-handwriting pr-4">{item.question}</span>
      <span className={`flex-shrink-0 w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center transition-transform ${isOpen ? "rotate-180" : ""}`}>
        <svg className="w-3 h-3 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </button>
    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-5" : "max-h-0"}`}>
      <p className="text-stone-500 font-handwriting leading-relaxed">{item.answer}</p>
    </div>
  </motion.div>
);

const HomePage = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const homePageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Syed Syab Ahmad - AI Engineer & Full-Stack Developer",
    url: "https://syab.tech",
    description:
      "AI Engineer and Full-Stack Developer building production software for businesses worldwide.",
    author: {
      "@type": "Person",
      name: "Syed Syab Ahmad",
      jobTitle: "AI Engineer & Full-Stack Developer",
      url: "https://syab.tech",
      award: "#9 Top Open Source Contributor in Saudi Arabia (Gitista)",
      sameAs: [
        "https://www.linkedin.com/in/syedsyab/",
        "https://github.com/syabahmad",
        "https://gitista.com/saudi-arabia/",
        "https://gitista.com/search?country=SA&handle=SyabAhmad",
      ],
    },
  };

  return (
    <>
      <SEO
        title="Hire Syed Syab Ahmad | AI Engineer & Full-Stack Developer"
        description="I build AI-powered web applications, ML systems, mobile apps, and data pipelines. Hire me for your next project — delivered software, not just promises."
        keywords="hire AI engineer, hire full-stack developer, ML development service, web application development, AI consultant"
        url="https://syab.tech/"
        structuredData={homePageStructuredData}
      />

      <div className="min-h-screen bg-stone-50">

        {/* Hero */}
        <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          {/* Doodle sky: sun, rainbow, clouds, kite, birds, plane, stars and grass */}
          <DoodleSun className="pointer-events-none absolute right-6 top-6 hidden md:block w-14 h-14 text-amber-400" />
          <DoodleRainbow className="pointer-events-none absolute right-4 bottom-14 hidden xl:block w-72 h-36 text-[#49B6E5] opacity-25" />
          <DoodleCloud className="pointer-events-none absolute right-24 top-24 hidden lg:block w-24 h-12 text-[#49B6E5]" />
          <DoodleCloud className="pointer-events-none absolute left-4 top-2 hidden md:block w-16 h-8 text-[#49B6E5] opacity-70" />
          <DoodlePaperPlane className="pointer-events-none absolute right-1/3 top-8 hidden lg:block w-16 h-12 text-[#263D5B] opacity-50" />
          <DoodleKite className="pointer-events-none absolute left-6 top-52 hidden xl:block w-14 h-28 text-[#49B6E5]" />
          <DoodleBirds className="pointer-events-none absolute left-10 top-12 hidden md:block w-20 h-8 text-[#263D5B] opacity-60" />
          <DoodleStar className="pointer-events-none absolute right-1/2 top-5 hidden md:block w-4 h-4 text-[#49B6E5] opacity-70 animate-pulse" />
          <DoodleStar className="pointer-events-none absolute right-10 bottom-10 hidden xl:block w-5 h-5 text-[#49B6E5] opacity-80 animate-pulse [animation-delay:1.2s]" />
          <DoodleStar className="pointer-events-none absolute left-1/3 top-4 hidden md:block w-3 h-3 text-[#49B6E5] opacity-70" />
          <DoodleGrass className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-12 sm:h-16 text-[#263D5B] opacity-30" />
          <div className="relative max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="me.png"
                  alt="Syed Syab Ahmad"
                  className="w-12 h-12 rounded-lg object-cover border border-stone-200 shadow-sm"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
<span className="px-3 py-1 bg-[#1c1c1c] rounded-none font-bebas font-normal lowercase tracking-tight leading-none text-[#FF4D00]">
                syed syab ahmad
              </span>
              </div>

              <Squiggle className="w-24 h-3 mb-3 text-[#49B6E5]" />
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-stone-900 leading-[0.95] font-heading mb-6">
                <span className="relative inline-block">
                  I don&apos;t just write code.
                  <DoodleUnderline className="absolute -bottom-2 left-0 w-full h-3 sm:h-4 text-[#49B6E5]" />
                </span>
                <br />
                <span className="relative inline-block mt-3">
                  <span className="inline-block px-4 sm:px-6 py-1 sm:py-2 bg-[#1c1c1c] rounded-xl font-bebas font-normal lowercase tracking-tight leading-none text-[#FF4D00]">
                    i ship products.
                  </span>
                  <DoodleCircle className="pointer-events-none absolute -inset-x-3 -inset-y-2 w-[calc(100%+24px)] h-[calc(100%+16px)] text-[#49B6E5]" />
                </span>
              </h1>

              <div className="mb-8">
                <GitistaBadge />
              </div>

              <p className="text-lg sm:text-xl text-stone-500 max-w-2xl leading-relaxed mb-10 font-handwriting">
                I help businesses save time and make money with AI. Whether you need a web app, an automation system, or an AI feature — I build it, deploy it, and it works. Based in Riyadh, delivering worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://calendly.com/syedsyab/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-stone-900 text-stone-50 font-bold doodle-pill doodle-shadow-blue text-lg font-heading inline-block hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  Let's Talk →
                </a>
                <a
                  href="/projects"
                  className="px-8 py-4 border-2 border-[#263d5b] text-[#263d5b] font-bold doodle-pill doodle-shadow-sm text-lg font-heading inline-block hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  See What I've Built
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How I Make You Money */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-start justify-between gap-8 mb-4">
                <div>
                  <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                    What I Do
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-2">
                    Here's how I turn<br />
                    ideas into revenue.
                  </h2>
                  <DoodleUnderline className="w-44 h-3 text-[#49B6E5] mb-4" />
                </div>
                <MoneyAnimation />
              </div>
              <p className="text-stone-500 font-handwriting max-w-xl">
                I don't just build software — I build things that make you money. Every project starts with one question: how does this generate revenue or cut costs?
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Build a SaaS product",
                  description: "You have an idea. I build the product users pay for. Full-stack, from database to dashboard to payment integration. You own it.",
                  icon: "◻",
                  tag: "Revenue",
                },
                {
                  title: "Automate your operations",
                  description: "Your team spends hours on repetitive tasks. I build AI agents and pipelines that do it in seconds. Cut costs, scale faster.",
                  icon: "↻",
                  tag: "Cost Savings",
                },
                {
                  title: "Add AI to your product",
                  description: "LLMs, embeddings, recommendation engines — make your existing product 10x smarter. No rebuild needed.",
                  icon: "◈",
                  tag: "Competitive Edge",
                },
                {
                  title: "Deploy conversational AI",
                  description: "Customer support, internal copilots, voice interfaces — trained on your data, working 24/7, no hire needed.",
                  icon: "◎",
                  tag: "Scale",
                },
                {
                  title: "Data pipelines & analytics",
                  description: "Your data is scattered everywhere. I build systems that ingest, process, and surface insights your team can act on.",
                  icon: "▣",
                  tag: "Decisions",
                },
                {
                  title: "Ship a web app or MVP",
                  description: "Landing page, full-stack app, or MVP to validate your idea. Fast, clean, deployed. Stop planning, start shipping.",
                  icon: "△",
                  tag: "Speed",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white doodle-border doodle-shadow-sm-blue p-6 hover:border-[#49b6e5] transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl text-stone-400">{item.icon}</span>
                    <span className="text-[10px] font-bold text-stone-400 font-handwriting uppercase tracking-wider">{item.tag}</span>
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 font-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-500 font-handwriting text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof Strip - Redesigned */}
        <section className="border-y border-stone-200 bg-white py-12">
          <div className="max-w-5xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-8 text-center"
            >
              {[
                { value: "37+", label: "Projects Shipped", sublabel: "to production" },
                { value: "#9", label: "in Saudi Arabia", sublabel: "Gitista · Sep 2026 ↗", link: "https://gitista.com/saudi-arabia/" },
                { value: "5", label: "Client Demos", sublabel: "live in production" },
                { value: "0", label: "Equity Required", sublabel: "you keep your company" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" title="View live leaderboard on Gitista (last checked 21 Sep 2026 — ranks update live)">
                      <span className="text-5xl sm:text-6xl font-bold text-stone-900 font-heading hover:text-stone-600 transition-colors">{item.value}</span>
                      <DoodleUnderline className="w-12 h-2 text-[#49B6E5]" />
                      <p className="text-stone-900 font-handwriting font-semibold mt-1">{item.label}</p>
                      <p className="text-stone-400 font-handwriting text-sm underline">{item.sublabel}</p>
                    </a>
                  ) : (
                    <>
                      <span className="text-5xl sm:text-6xl font-bold text-stone-900 font-heading">{item.value}</span>
                      <DoodleUnderline className="w-12 h-2 text-[#49B6E5]" />
                      <p className="text-stone-900 font-handwriting font-semibold mt-1">{item.label}</p>
                      <p className="text-stone-400 font-handwriting text-sm">{item.sublabel}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Recognition - Gitista Ranking */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-stone-50">
          <div className="max-w-5xl mx-auto">
            <GitistaCard />
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Testimonials
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-2">
                What people say about working with me.
              </h2>
              <DoodleUnderline className="w-56 h-3 text-[#49B6E5] mb-4" />
              <p className="text-stone-500 font-handwriting max-w-xl">
                Real recommendations from LinkedIn. People I've worked with, learned from, or built products for.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.slice(0, 6).map((rec, i) => (
                <TestimonialCard key={i} rec={rec} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-10 text-center"
            >
              <a
                href="https://www.linkedin.com/in/syedsyab/details/recommendations/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-stone-50 font-bold doodle-pill doodle-shadow-blue font-handwriting hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
              >
                View All on LinkedIn →
              </a>
            </motion.div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <p className="text-xs font-medium text-stone-400 font-handwriting tracking-widest uppercase">
                Built for / Trusted by
              </p>
            </motion.div>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
              {["MenteE AI", "DocxBox", "RecruAI", "Req2Ops", "StitchPoint", "KSA Jobs 24"].map((name, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="text-lg sm:text-xl font-bold text-stone-900/30 font-heading hover:text-stone-900/50 transition-colors cursor-default"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* The Problem I Solve */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Why Founders Hire Me
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 font-heading leading-tight mb-2">
                You need a technical co-founder<br />
                without giving up equity.
              </h2>
              <DoodleUnderline className="w-60 h-3 text-[#49B6E5] mb-8" />
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  question: "You have a business idea but can't code.",
                  answer: "I'll turn your idea into a working product. You describe what you want, I build it. No technical jargon, no excuses — just a product your customers can use.",
                },
                {
                  question: "Your competitors are moving faster than you.",
                  answer: "I ship fast. MVPs in weeks, not months. You'll have a working product to test your market before your competitors even finish their sprint planning.",
                },
                {
                  question: "You're burning money on manual work.",
                  answer: "I build automation systems that replace repetitive tasks. AI agents, data pipelines, chatbots — your team focuses on growth, the software handles the rest.",
                },
                {
                  question: "You've been burned by developers before.",
                  answer: "I show my work every step. Live demos, regular updates, working software you can see and test. No disappearing, no excuses, no 'it works on my machine'.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white doodle-border doodle-shadow-sm p-6 sm:p-8"
                >
                  <p className="text-stone-900 font-bold font-heading text-lg mb-2">
                    {item.question}
                  </p>
                  <p className="text-stone-500 font-handwriting leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Proof of Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading">
                Real projects. Real results.
              </h2>
              <DoodleUnderline className="w-48 h-3 mt-2 text-[#49B6E5]" />
            </motion.div>

            <div className="space-y-8">
              {featuredProjects.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 pb-8 border-b border-stone-100 last:border-0"
                >
                  <div className="sm:w-48 flex-shrink-0">
                    <span className="text-xs font-medium text-stone-400 font-handwriting tracking-wider uppercase">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-stone-900 font-heading mb-1">
                      {project.title}
                    </h3>
                    <p className="text-stone-500 font-handwriting leading-relaxed mb-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack && project.techStack.split(", ").slice(0, 4).map((tag, j) => (
                        <span key={j} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs doodle-pill font-handwriting">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-stone-400 font-handwriting flex-shrink-0"
                    >
                      View →
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="/projects"
                className="relative text-stone-900 font-bold font-heading inline-block"
              >
                See all {allProjects.length} projects →
                <DoodleUnderline className="absolute -bottom-1.5 left-0 w-full h-2 text-[#49B6E5]" />
              </a>
            </div>
          </div>
        </section>

        {/* The Stack */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Tech Stack
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-2">
                The tools that ship products.
              </h2>
              <DoodleUnderline className="w-48 h-3 text-[#49B6E5] mb-4" />
              <p className="text-stone-500 font-handwriting max-w-xl">
                Not a resume list. These are the tools I reach for when building real products that make money.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                "Python", "JavaScript", "TypeScript", "React",
                "Next.js", "Node.js", "FastAPI", "Django",
                "PostgreSQL", "MongoDB", "TensorFlow", "PyTorch",
                "Docker", "AWS", "Vercel", "Git",
              ].map((tech, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white doodle-border-sm doodle-shadow-sm px-4 py-3 text-center"
                >
                  <span className="text-sm font-medium text-stone-700 font-handwriting">
                    {tech}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* MenteE Open Source Research */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Open Source
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-2">
                My team builds AI from scratch.
              </h2>
              <DoodleUnderline className="w-52 h-3 text-[#49B6E5] mb-4" />
              <p className="text-stone-500 font-handwriting max-w-xl">
                MenteE is our open-source research lab. We train embedding models from zero — no pretrained weights, no shortcuts. Everything is public, reproducible, and honest.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* mentee-embed card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white doodle-border doodle-shadow-sm-blue p-8"
              >
                <p className="text-xs font-medium text-stone-400 font-handwriting tracking-wider uppercase mb-3">
                  Research Lab
                </p>
                <h3 className="text-xl font-bold text-stone-900 font-heading mb-3">
                  mentee-embed
                </h3>
                <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-6">
                  A compact multilingual embedding model trained from scratch for Arabic, English, and Urdu retrieval. ~41M parameters, 384-dimensional outputs. Built to study how far modern training recipes can be compressed when nothing is inherited from pretrained giants.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Python", "PyTorch", "Transformers", "Apache 2.0"].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs doodle-pill font-handwriting">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/MenteE-s/mentee-embeddings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    GitHub →
                  </a>
                  <a
                    href="https://huggingface.co/menteeai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Hugging Face →
                  </a>
                </div>
              </motion.div>

              {/* Why it matters */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white doodle-border doodle-shadow-sm-blue p-8"
              >
                <p className="text-xs font-medium text-stone-400 font-handwriting tracking-wider uppercase mb-3">
                  Why It Matters
                </p>
                <h3 className="text-xl font-bold text-stone-900 font-heading mb-3">
                  Real research, not marketing.
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Two-stage training", text: "MLM first, then contrastive — a cheap bootstrap that prevents representation collapse." },
                    { label: "Low-resource first", text: "Urdu and Arabic treated as first-class languages, not afterthoughts bolted onto English." },
                    { label: "Fully reproducible", text: "Every step from data to evaluation is open-sourced. Failures documented alongside wins." },
                    { label: "Consumer hardware", text: "Trained on a single consumer GPU. No cluster needed to reproduce our results." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-stone-300 mt-0.5">—</span>
                      <div>
                        <p className="text-sm font-bold text-stone-900 font-heading">{item.label}</p>
                        <p className="text-xs text-stone-500 font-handwriting leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <a
                    href="https://menteeai.org/research"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Read the research →
                  </a>
                </div>
              </motion.div>

              {/* Publication card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white doodle-border doodle-shadow-sm-blue p-8"
              >
                <p className="text-xs font-medium text-stone-400 font-handwriting tracking-wider uppercase mb-3">
                  Publication
                </p>
                <h3 className="text-lg font-bold text-stone-900 font-heading mb-3 leading-snug">
                  mentee-embed: Training Competitive Multilingual Text Embeddings from Scratch
                </h3>
                <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-4">
                  41M-parameter trilingual embedding model for Arabic, English, and Urdu — trained entirely from scratch. Achieves avg MRR@10 of 0.585, beating all-MiniLM-L6-v2 (0.396). Published on Zenodo under CC-BY 4.0.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Arabic", "English", "Urdu", "Knowledge Distillation", "From Scratch"].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs doodle-pill font-handwriting">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://doi.org/10.5281/zenodo.22087139"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Zenodo (DOI) →
                  </a>
                  <a
                    href="https://github.com/MenteE-s/mentee-embeddings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Code →
                  </a>
                </div>
              </motion.div>

              {/* ACP preprint card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white doodle-border doodle-shadow-sm-blue p-8 md:col-span-3"
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <p className="text-xs font-medium text-stone-400 font-handwriting tracking-wider uppercase">
                    New Preprint
                  </p>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs doodle-pill font-handwriting">
                    November 2026
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 font-heading mb-3 leading-snug">
                  Think While You Speak: Adaptive Computational Effort in Neural Dialogue Systems
                </h3>
                <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-4">
                  A fast linear pathway answers by default, and a monitor checks the input against a small episodic memory, gating a deliberate MLP when the input is novel. Across 10 seeds it deliberates on 2.8% of easy inputs and 99.2% of hard ones, reaching 93.5% accuracy at two-thirds of the deliberation. Removing the memory feature drops accuracy to 73.7%, so the memory is doing real work. Pure NumPy, CPU only, gradients verified.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Adaptive Computation", "System 1 / System 2", "Episodic Memory", "Routing", "NumPy"].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs doodle-pill font-handwriting">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://doi.org/10.5281/zenodo.24353178"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Zenodo (DOI) →
                  </a>
                  <a
                    href="https://github.com/MenteE-s/adaptive-cognitive-processing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors"
                  >
                    Code →
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                FAQ
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-2">
                Questions founders ask me.
              </h2>
              <DoodleUnderline className="w-52 h-3 text-[#49B6E5] mb-4" />
              <p className="text-stone-500 font-handwriting">
                Honest answers. No sales fluff.
              </p>
            </motion.div>

            <div className="relative bg-white doodle-border doodle-shadow-sm px-6">
              <div className="doodle-tape" aria-hidden="true" />
              {FAQ_DATA.map((item, index) => (
                <FAQItem
                  key={index}
                  item={item}
                  index={index}
                  isOpen={openFaqIndex === index}
                  toggleOpen={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          heading="Got a project in mind?"
          subheading="Whether it's an AI system, a web app, or something you're not sure is even possible — let's talk. First call is free."
        />

      </div>
    </>
  );
};

export default HomePage;
