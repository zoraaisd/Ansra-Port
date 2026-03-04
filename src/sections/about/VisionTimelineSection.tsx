import { motion } from "framer-motion";
import { Map, Zap, Network, Store } from "lucide-react";


const visionTargets = [
  {
    icon: <Store size={28} />,
    year: "FY 2026",
    title: "National Franchise Expansion",
    desc: "Targeting 50+ operational outlets for Dip & Dash across strategic locations, establishing dominant regional hospitality leadership."
  },
  {
    icon: <Zap size={28} />,
    year: "FY 2027",
    title: "AI Enterprise Strengthening",
    desc: "Full-scale integration of Zora Global AI systems across all subsidiaries, driving automation, analytics, and institutional efficiency."
  },
  {
    icon: <Map size={28} />,
    year: "FY 2028",
    title: "International Market Expansion",
    desc: "Accelerated global manpower deployment and overseas education services expansion into emerging international corridors."
  },
  {
    icon: <Network size={28} />,
    year: "FY 2030",
    title: "Industrial Consolidation & Synergy",
    desc: "Cross-division integration and industrial trade consolidation ensuring sustained institutional capital growth."
  }
];

export default function VisionTimelineSection() {
  return (
    <section className="relative py-28 bg-gradient-to-br from-ansar-purple-midnight via-[#1f1740] to-ansar-purple-dark overflow-hidden">

      {/* Animated Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-ansar-purple/20 blur-[150px] rounded-full opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* FIXED HEADER VISIBILITY */}
        <div className="text-white">
          <div className="mb-16 max-w-4xl">

            <p className="text-ansar-gold tracking-[0.3em] uppercase text-xs font-semibold mb-6">
              The Roadmap Ahead
            </p>

            <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
              Strategic Vision{" "}
              <span className="bg-gradient-to-r from-ansar-gold to-ansar-purple-light bg-clip-text text-transparent">
                2026–2030
              </span>
            </h2>

          </div>
        </div>

        <div className="max-w-3xl mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed font-light"
          >
            The upcoming half-decade represents a phase of accelerated yet disciplined
            growth. Our 2026–2030 Strategic Vision is engineered to exponentially
            increase enterprise value through sectoral scaling, AI integration,
            and global expansion.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-ansar-gold via-ansar-purple-light to-transparent" />

          <div className="space-y-24">

            {visionTargets.map((target, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? "md:flex-row-reverse" : ""
                    }`}
                >

                  {/* Timeline Icon Node */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-2xl z-20 group">

                    <div className="absolute inset-0 rounded-full bg-ansar-purple-light/30 blur-xl opacity-0 group-hover:opacity-70 transition duration-500" />

                    <div className="relative w-12 h-12 rounded-full bg-ansar-purple-light text-white flex items-center justify-center">
                      {target.icon}
                    </div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 80 : -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className={`ml-16 sm:ml-20 md:ml-0 md:w-1/2 ${isEven ? "md:pr-24 text-right" : "md:pl-24"
                      }`}
                  >

                    <div className="relative bg-white/95 backdrop-blur-xl border border-white/20 p-6 sm:p-10 rounded-3xl shadow-2xl group hover:-translate-y-2 transition-all duration-500 overflow-hidden">

                      {/* Hover Gradient Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-ansar-purple-light/10 to-ansar-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <span className="inline-block px-4 py-1 rounded-full bg-ansar-gold/10 text-ansar-gold text-xs font-bold tracking-widest mb-5">
                        {target.year}
                      </span>

                      <h3 className="text-2xl font-heading font-bold text-ansar-text-dark mb-4 group-hover:text-ansar-purple-light transition-colors">
                        {target.title}
                      </h3>

                      <p className="text-ansar-text-dark/80 leading-relaxed">
                        {target.desc}
                      </p>

                      {/* Bottom Accent Line */}
                      <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-ansar-purple-light to-ansar-gold group-hover:w-full transition-all duration-500" />
                    </div>

                  </motion.div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}