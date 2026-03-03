import { motion } from "framer-motion";
import ansarLogo from "../../assets/Kensie-logo.png"; // adjust path if needed

export default function AboutHeroSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-[#1B1830] to-[#2A2550] overflow-hidden border-b border-white/5">

      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-ansar-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Subtitle */}
            <p className="text-xs tracking-[0.4em] uppercase text-ansar-gold mb-6">
              Who We Are
            </p>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
              A Legacy of <br />
              <span className="text-ansar-lavender-highlight">
                Institutional Excellence.
              </span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-ansar-text-soft leading-relaxed mb-10 max-w-xl"
            >
              Ansar Group of Companies operates as a structured multi-sector
              enterprise built on corporate governance, regulatory discipline,
              and financial oversight. We develop, manage, and scale businesses
              across hospitality, technology, international services, and
              industrial trade.
            </motion.p>

            {/* Gold Divider */}
            <div className="w-20 h-[2px] bg-ansar-gold" />

          </div>

          {/* RIGHT LOGO BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center"
          >
            {/* <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-16 shadow-2xl"> */}

              {/* Soft Inner Glow */}
              {/* <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" /> */}

              <img
                src={ansarLogo}
                alt="Ansar Group Logo"
                className="relative w-80 lg:w-96 object-contain"
              />
            {/* </div> */}
          </motion.div>

        </div>
      </div>
    </section>
  );
}