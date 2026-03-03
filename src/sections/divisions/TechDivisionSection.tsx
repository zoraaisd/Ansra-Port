import { motion } from "framer-motion";
import zoraIcon from "../../assets/Zora Icon.png"; // adjust path if needed
/* ===============================
   TOP HEADER ICON ONLY
   (Change this freely)
================================= */
function ZoraHeaderIcon({ className }: { className?: string }) {
  return (
    <img
      src={zoraIcon}
      alt="Zora Icon"
      className={`object-contain ${className}`}
    />
  );
}

/* ===============================
   Core Capabilities
================================= */
const capabilities = [
  "AI-enabled enterprise systems",
  "SaaS architecture development",
  "Automation platforms",
  "Cloud-based infrastructure solutions",
  "Scalable digital ecosystems",
  "Business intelligence systems",
];

export default function TechDivisionSection() {
  return (
    <section
      id="tech"
      className="py-24 bg-ansar-lavender relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">

              {/* 🔥 UPDATED ICON (Bigger + No Heavy Background Feel) */}
              <div className="flex items-center justify-center text-ansar-purple-light">
                <ZoraHeaderIcon className="w-8 h-8" />
              </div>

              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-ansar-gold font-semibold">
                  Technology & Digital Innovation
                </p>
                <h2 className="text-3xl font-heading font-bold text-ansar-text-dark">
                  Zora Global AI Technologies Pvt. Ltd.
                </h2>
              </div>
            </div>

            <p className="text-ansar-text-dark/70 leading-relaxed mb-6">
              Enterprise-grade technology development and automation company
              operating under Kensei Holdings since 2021. Zora Global serves as
              the digital backbone for all internal divisions while supporting
              external enterprise clients.
            </p>

            <p className="text-ansar-text-dark/70 leading-relaxed mb-10">
              Specializing in AI-enabled enterprise systems, scalable cloud
              infrastructure, and SaaS product ecosystems designed for long-term
              digital transformation.
            </p>

            {/* BUTTON GROUP (UNCHANGED ICONS) */}
            <div className="flex flex-wrap gap-5">

              {/* View Products */}
              <a
                href="https://www.zoraai.us/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-ansar-purple-light text-white font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <span className="absolute inset-0 bg-ansar-purple-light blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                <span className="relative z-10">View Products Platform</span>

                {/* Button Arrow Icon (UNCHANGED) */}
                <svg
                  className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 12H18M12 6L18 12L12 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              {/* View Services */}
              <a
                href="https://www.zoraglobalai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-ansar-purple-light text-ansar-purple-light font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:bg-ansar-purple-light hover:text-white"
              >
                <span className="absolute inset-0 bg-ansar-purple-light blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                <span className="relative z-10">Explore Enterprise Services</span>

                {/* Button Arrow Icon (UNCHANGED) */}
                <svg
                  className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 12H18M12 6L18 12L12 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

            </div>
          </motion.div>

          {/* RIGHT SIDE - CAPABILITIES */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 rounded-2xl border border-white/20 bg-white shadow-sm"
          >
            <h3 className="text-lg font-heading font-bold text-ansar-text-dark mb-6 pb-4 border-b border-gray-100">
              Core Capabilities
            </h3>

            <ul className="space-y-4">
              {capabilities.map((cap, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 text-ansar-text-dark/80"
                >
                  <div className="w-2 h-2 rounded-full bg-ansar-purple-light" />
                  <span className="text-sm">{cap}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}