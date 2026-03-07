import { motion } from "framer-motion";
import SectionHeader from "../../components/ui/SectionHeader";
import aashikImage from "../../assets/aashik1.webp";
import sadhamImage from "../../assets/sadham.webp";

const partners = [
  {
    name: "S. Aashik Ali, MBA",
    role: "Co-Founder, Kensei Group",
    image: aashikImage,
    bio: `As Co-Founder of Kensei and its diversified sub-brands, Mr. S. Aashik Ali plays a pivotal role in strategic expansion, operational integration, and scalable growth execution across verticals.`,
    achievements: [
      "Franchise expansion leadership for Dip & Dash and allied brands.",
      "Operational architecture development across multiple subsidiaries.",
      "Structured growth roadmap for multi-vertical scalability.",
      "Performance optimization systems integration across divisions."
    ]
  },
  {
    name: "Dr. K. Sadham Hussain, B.A., LL.B",
    role: "Co-Founder, Optimus Global",
    image: sadhamImage,
    bio: `As Co-Founder of Optimus Global, Dr. K. Sadham Hussain contributes legal expertise, governance structuring, and international compliance advisory, strengthening institutional foundations across entities.`,
    achievements: [
      "Recognized by the Indian Book of World Records.",
      "Recognized by the American Book of World Records.",
      "President – Voice for Men, Tamil Nadu Chapter (Malaysia Association).",
      "Strategic legal advisory across manpower and international services."
    ]
  }
];

export default function StrategicPartnersSection() {
  return (
    <section className="py-24 bg-ansar-lavender relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader
          subtitle="Executive Board"
          title="Strategic Partners"
          alignment="center"
          className="mb-20"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-white/20 flex flex-col"
            >

              <div className="p-10 flex flex-col flex-1 items-center">

                {/* IMAGE */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0 border-4 border-ansar-gold/20 shadow-xl mb-6 bg-gray-50">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* HEADER */}
                <div className="text-center w-full mb-8">
                  <h3 className="text-2xl font-heading font-bold text-ansar-text-dark mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-ansar-gold uppercase tracking-wide text-sm font-semibold">
                    {partner.role}
                  </p>
                </div>

                {/* CONTENT */}
                <p className="text-ansar-text-dark/80 leading-relaxed mb-8 font-light text-left w-full">
                  {partner.bio}
                </p>

                <div className="border-t border-gray-100 pt-6 mt-auto w-full text-left">
                  <h4 className="text-sm font-semibold tracking-widest uppercase text-ansar-purple mb-4">
                    Key Achievements
                  </h4>

                  <ul className="space-y-3 text-sm text-ansar-text-dark/80">
                    {partner.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-ansar-purple mt-2 shrink-0" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}