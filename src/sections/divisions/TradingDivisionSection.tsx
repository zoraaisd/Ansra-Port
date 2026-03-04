import { motion } from 'framer-motion';
import { Briefcase, TrendingUp } from 'lucide-react';

// ─── TRADING & INDUSTRIAL DIVISION ───────────────────────────────────────────
// Subsidiary: A.S. Traders
// Strategic Position: Revenue-stable, asset-backed trade operations
// ─────────────────────────────────────────────────────────────────────────────

const activities = [
    "Industrial lubricant distribution",
    "Timber trading operations",
    "B2B supply chain management",
    "Structured procurement systems",
    "Vendor network expansion",
    "Diversified commodities portfolio"
];

export default function TradingDivisionSection() {
    return (
        <section id="trading" className="py-24 bg-ansar-lavender relative scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Visual/Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                            {/* Replace with: import tradingImg from '../../assets/Trading.jpg' */}
                            <img
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop"
                                alt="A.S. Traders"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>

                        {/* Strategic Position Badge */}
                        <div className="mt-4 sm:absolute sm:-bottom-5 sm:left-8 sm:right-8 glass-panel bg-ansar-purple-midnight/90 backdrop-blur-xl border border-white/10 p-5 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-ansar-gold/20 flex items-center justify-center">
                                    <TrendingUp size={18} className="text-ansar-gold" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Strategic Position</p>
                                    <p className="text-white text-sm font-semibold">Revenue-Stable, Asset-Backed Trade Operations</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="pt-0 sm:pt-8"
                    >
                        {/* Division Header */}
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-ansar-purple/10 text-ansar-purple-light flex items-center justify-center">
                                <Briefcase size={24} />
                            </div>
                            <div>
                                <p className="text-xs tracking-[0.3em] uppercase text-ansar-gold font-semibold">Trading & Industrial Division</p>
                                <h2 className="text-3xl font-heading font-bold text-ansar-text-dark">A.S. Traders</h2>
                            </div>
                        </div>

                        <p className="text-ansar-text-dark/70 leading-relaxed mb-8">
                            A.S. Traders is the industrial distribution and trade arm of Kensie Holdings, operating since 2021 with a focus on asset-backed commodity trade. The division maintains structured procurement systems and expanding vendor networks across key industrial categories.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activities.map((activity, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.07 }}
                                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100 text-sm text-ansar-text-dark/80"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold shrink-0" />
                                    {activity}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
