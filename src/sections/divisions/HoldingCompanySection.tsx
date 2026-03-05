import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building2, Calendar, ArrowRight } from 'lucide-react';
import kenseiLogo from '../../assets/Kensie-logo.webp';

// ─── HOLDING COMPANY IDENTITY ───────────────────────────────────────────────
// Kensie is the umbrella holding company under which all divisions operate.
// Founded: 2021 | Chairman: Dr. Advocate S. Ansar Ali
// ─────────────────────────────────────────────────────────────────────────────

const divisions = [
    { label: "Food & Hospitality", route: "#food" },
    { label: "Technology & AI", route: "#tech" },
    { label: "Educational Sector", route: "#international" },
    { label: "Trading & Industrial", route: "#trading" },
    { label: "Lucky International Trade Services", route: "#lucky" },
];

export default function HoldingCompanySection() {
    return (
        <section className="relative py-28 bg-gradient-to-br from-[#1B1830] to-[#2A2550] overflow-hidden border-b border-white/5">
            {/* Background Glow */}
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-ansar-gold/5 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-ansar-purple/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Holding Company Badge */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="h-px flex-1 max-w-[80px] bg-ansar-gold/40" />
                    <span className="text-xs tracking-[0.4em] uppercase text-ansar-gold font-semibold">Holding Company</span>
                    <div className="h-px flex-1 max-w-[80px] bg-ansar-gold/40" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Identity */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <img src={kenseiLogo} alt="Kensie Holdings" className="h-16 object-contain" />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-4">
                            Kensie Holdings
                        </h1>
                        <p className="text-ansar-gold tracking-widest uppercase text-xs font-semibold mb-8">
                            Parent Holding Company
                        </p>

                        <p className="text-lg text-ansar-text-soft leading-relaxed mb-8">
                            Kensie is the parent holding company overseeing and integrating all subsidiary enterprises of the Ansar Group. Established under the strategic direction of Dr. Advocate S. Ansar Ali, Kensie provides centralized governance, capital allocation, and institutional oversight across four primary divisions.
                        </p>

                        <div className="flex flex-wrap gap-6 mb-10">
                            <div className="flex items-center gap-3">
                                <Calendar size={18} className="text-ansar-gold" />
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Established</p>
                                    <p className="text-white font-semibold">2021</p>
                                </div>
                            </div>
                            <div className="w-px h-10 bg-white/10" />
                            <div className="flex items-center gap-3">
                                <Building2 size={18} className="text-ansar-gold" />
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Subsidiaries</p>
                                    <p className="text-white font-semibold">5 Core Divisions</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Division Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">Divisions Under Kensie</p>
                        {divisions.map((div, i) => (
                            <motion.div
                                key={div.label}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                            >
                                <Link
                                    to={div.route}
                                    className="flex items-center justify-between p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-ansar-gold/30 transition-all group"
                                >
                                    <span className="text-white font-medium group-hover:text-ansar-gold transition-colors">{div.label}</span>
                                    <ArrowRight size={16} className="text-gray-500 group-hover:text-ansar-gold group-hover:translate-x-1 transition-all" />
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
