import { motion } from "framer-motion";
import internationalIcon from "../../assets/opt-logo.png"; // 🔥 your PNG icon

// ─── INTERNATIONAL SERVICES DIVISION ─────────────────────────────────────────
// Subsidiaries:
//   - Optimus Global Manpower Pvt. Ltd.
//   - Optimus Overseas Educational Consultant
// ─────────────────────────────────────────────────────────────────────────────

const subsidiaries = [
  {
    name: "Optimus Global Manpower Pvt. Ltd.",
    focus: "International Workforce Deployment",
    areas: [
      "International recruitment & workforce deployment",
      "Overseas employment facilitation",
      "Cross-border regulatory compliance",
      "End-to-end relocation and placement support",
    ],
  },
  {
    name: "Optimus Overseas Educational Consultant",
    focus: "Global Education Services",
    areas: [
      "Student visa processing & documentation",
      "Global university admissions & counseling",
      "Overseas study pathway planning",
      "Institutional academic partnership facilitation",
    ],
  },
];

export default function InternationalDivisionSection() {
  return (
    <section
      id="international"
      className="py-24 bg-white relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Division Header */}
        <div className="flex items-center gap-4 mb-6">

          {/* 🔥 PNG ICON (Replaces Globe2) */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-20 h-20 bg-ansar-purple-light/10 blur-2xl rounded-full" />
            <img
              src={internationalIcon}
              alt="International Services Icon"
              className="relative w-14 h-14 object-contain"
            />
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-ansar-gold font-semibold">
              International Services Division
            </p>
            <h2 className="text-3xl font-heading font-bold text-ansar-text-dark">
              Optimus Global
            </h2>
          </div>
        </div>

        <p className="text-ansar-text-dark/70 max-w-3xl leading-relaxed mb-4 ml-14">
          The International Services Division facilitates global mobility
          through two specialized subsidiaries under Kensie Holdings.
          Operations are governed by structured compliance mechanisms aligned
          with international manpower regulations.
        </p>

        <div className="ml-14 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ansar-gold/10 border border-ansar-gold/20 text-ansar-gold text-xs font-semibold tracking-wide uppercase">
            Compliance-Driven International Operations
          </div>
        </div>

        {/* Subsidiaries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {subsidiaries.map((sub, i) => (
            <motion.div
              key={sub.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="p-8 rounded-2xl border border-gray-200 bg-ansar-lavender/40 hover:border-ansar-purple/30 hover:shadow-lg transition-all"
            >
              <div className="mb-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-ansar-gold font-semibold">
                  {sub.focus}
                </span>
              </div>

              <h3 className="text-xl font-heading font-bold text-ansar-text-dark mb-6">
                {sub.name}
              </h3>

              <ul className="space-y-3">
                {sub.areas.map((area, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-3 text-sm text-ansar-text-dark/80"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold mt-1.5 shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* 🔥 EXPLORE BUTTON (Bottom) */}
        <div className="mt-16 text-center">
          <a
            href="https://www.optimusglobalmanpower.com/" // 🔥 Replace with your real website
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-ansar-purple-light text-white font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Explore International Division

            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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

      </div>
    </section>
  );
}