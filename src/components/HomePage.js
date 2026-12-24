import React from "react";
import { motion } from "framer-motion";
import SEO from "./SEO";
import CTASection from "./CTASection";
import MoneyAnimation from "./MoneyAnimation";
import { GitistaBadge } from "./GitistaRank";
import recommendations from "../data/recommendationsData";

let allProjects = [];
try {
  allProjects = require("../data/projectsData").default || [];
} catch (error) {
  allProjects = [];
}

const FEATURED_TITLES = ["MenteE Embed Models", "Req2Ops", "AI Voice Agent"];
const featuredProjects = FEATURED_TITLES.map(title => allProjects.find(p => p.title === title)).filter(Boolean);

const TestimonialCard = ({ rec }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col h-full"
  >
    <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-6 flex-1">
      "{rec.text}"
    </p>
      <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
      <div className="w-10 h-10 bg-stone-900 flex items-center justify-center shadow-sm rounded-full text-white font-bold text-sm font-heading">
        {rec.recommender.charAt(0)}
      </div>
      <div>
        <p className="font-bold text-stone-900 font-handwriting text-sm">{rec.recommender}</p>
        <p className="text-stone-500 font-handwriting text-xs">{rec.designation}</p>
      </div>
    </div>
  </motion.div>
);

const HomePage = () => {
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
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="me.png"
                  alt="Syed Syab Ahmad"
                  className="w-48 h-16 sm:w-64 sm:h-20 rounded-lg object-cover border border-stone-200 shadow-sm"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
<span className="px-3 py-1 bg-[#1c1c1c] rounded-none font-bebas font-normal lowercase tracking-tight leading-none text-[#FF4D00]">
                syed syab ahmad
              </span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-stone-900 leading-[0.95] font-heading mb-6">
                I don&apos;t just write code.<br />
              <span className="inline-block mt-3 px-4 sm:px-6 py-1 sm:py-2 bg-[#1c1c1c] rounded-xl font-bebas font-normal lowercase tracking-tight leading-none text-[#FF4D00]">
                i ship products.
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
                  className="px-8 py-4 bg-stone-900 text-stone-50 font-bold rounded-lg text-lg font-heading shadow-lg inline-block"
                >
                  Let's Talk →
                </a>
                <a
                  href="/projects"
                  className="px-8 py-4 border-2 border-stone-300 text-stone-600 font-bold rounded-lg text-lg font-heading inline-block"
                >
                  See What I've Built
                </a>
                <a
                  href="/Syed Syab Ahmad.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border-2 border-stone-300 text-stone-600 font-bold rounded-lg text-lg font-heading inline-block"
                >
                  Download Resume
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
                  <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-4">
                    Here's how I turn<br />
                    ideas into revenue.
                  </h2>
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
                  className="bg-stone-50 border border-stone-200 rounded-lg p-6 hover:border-stone-300 transition-colors"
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
                      <p className="text-stone-900 font-handwriting font-semibold mt-1">{item.label}</p>
                      <p className="text-stone-400 font-handwriting text-sm underline">{item.sublabel}</p>
                    </a>
                  ) : (
                    <>
                      <span className="text-5xl sm:text-6xl font-bold text-stone-900 font-heading">{item.value}</span>
                      <p className="text-stone-900 font-handwriting font-semibold mt-1">{item.label}</p>
                      <p className="text-stone-400 font-handwriting text-sm">{item.sublabel}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </motion.div>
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
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-4">
                What people say about working with me.
              </h2>
              <p className="text-stone-500 font-handwriting max-w-xl">
                Real recommendations from LinkedIn. People I've worked with, learned from, or built products for.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.slice(0, 3).map((rec, i) => (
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
                className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-stone-50 font-bold rounded-lg font-handwriting hover:bg-stone-800 transition-colors"
              >
                View All on LinkedIn →
              </a>
            </motion.div>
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
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 font-heading leading-tight mb-8">
                You need a technical co-founder<br />
                without giving up equity.
              </h2>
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
                  className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8"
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
                        <span key={j} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs rounded-full font-handwriting">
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
                className="text-stone-900 font-bold font-heading inline-block"
              >
                See all {allProjects.length} projects →
              </a>
            </div>
          </div>
        </section>


        {/* Research & AI Work */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <p className="text-sm font-medium text-stone-400 mb-4 font-handwriting tracking-widest uppercase">
                Research & AI
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-heading mb-4">
                I build AI models from scratch.
              </h2>
              <p className="text-stone-500 font-handwriting max-w-xl">
                Open-source research lab. Trained embedding models and adaptive neural systems — published, reproducible, honest.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* mentee-embed */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-stone-50 border border-stone-200 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-stone-900 font-heading">mentee-embed</h3>
                  <span className="px-2 py-0.5 bg-stone-200 text-stone-600 text-xs rounded-full font-handwriting">41M params</span>
                </div>
                <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-4">
                  Trilingual embedding model (Arabic, English, Urdu) trained entirely from scratch. Beats all-MiniLM-L6-v2 on retrieval benchmarks. Published on Zenodo.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["PyTorch", "Transformers", "Arabic", "Urdu", "From Scratch"].map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white text-stone-600 text-xs rounded-full font-handwriting border border-stone-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="https://doi.org/10.5281/zenodo.22087139" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors">Paper →</a>
                  <a href="https://github.com/MenteE-s/mentee-embeddings" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors">Code →</a>
                  <a href="https://huggingface.co/menteeai" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors">Models →</a>
                </div>
              </motion.div>

              {/* ACP preprint */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-stone-50 border border-stone-200 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-stone-900 font-heading">Think While You Speak</h3>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs rounded-full font-handwriting">Preprint</span>
                </div>
                <p className="text-stone-500 font-handwriting text-sm leading-relaxed mb-4">
                  Adaptive computation in neural dialogue. Fast linear pathway by default, deliberate MLP gated by episodic memory when input is novel. 93.5% accuracy at 2/3 deliberation.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Adaptive Computation", "System 1/2", "Episodic Memory", "NumPy"].map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white text-stone-600 text-xs rounded-full font-handwriting border border-stone-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="https://doi.org/10.5281/zenodo.24353178" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors">Paper →</a>
                  <a href="https://github.com/MenteE-s/adaptive-cognitive-processing" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-stone-900 font-heading hover:text-stone-600 transition-colors">Code →</a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-8 text-center"
            >
              <a href="https://menteeai.org/research" target="_blank" rel="noopener noreferrer" className="text-stone-900 font-bold font-heading inline-block">
                Read all research →
              </a>
            </motion.div>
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
