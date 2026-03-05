import { motion } from 'framer-motion';
import {
    Globe2,
    Laptop2,
    Building2,
    Package,
    Users,
    TrendingUp,
} from 'lucide-react';
import luckyTradeImg from '../../assets/lucky-trade.webp';

// ─── LUCKY INTERNATIONAL TRADE SERVICES ──────────────────────────────────────
// Portfolio Initiative: Multi-industry international trade & enterprise solutions
// ─────────────────────────────────────────────────────────────────────────────

const services = [
    {
        icon: Globe2,
        title: 'Imports & Exports',
        description:
            'Facilitating global trade through import and export operations across multiple international markets.',
    },
    {
        icon: TrendingUp,
        title: 'Trading Solutions',
        description:
            'Providing exposure to financial and commodity markets including stocks, forex, and digital assets.',
    },
    {
        icon: Laptop2,
        title: 'IT & Digital Services',
        description:
            'Delivering technology solutions including software development, web platforms, and digital consulting.',
    },
    {
        icon: Building2,
        title: 'Real Estate',
        description:
            'Supporting property development and investment opportunities in residential and commercial sectors.',
    },
    {
        icon: Package,
        title: 'Logistics & Shipping',
        description:
            'Managing transportation, warehousing, and supply chain operations for global trade activities.',
    },
    {
        icon: Users,
        title: 'Business Consultancy',
        description:
            'Providing recruitment support, manpower solutions, and enterprise advisory services.',
    },
];

const highlights = [
    'International trade and logistics support',
    'Technology and digital business solutions',
    'Strategic consulting for business growth',
];

export default function LuckySection() {
    return (
        <section id="lucky" className="py-24 bg-white relative scroll-mt-24 overflow-hidden">

            {/* ── Decorative background glow ── */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ansar-purple/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* ════════════════════════════════════════════
            SECTION HEADER
        ════════════════════════════════════════════ */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <p className="text-xs tracking-[0.35em] uppercase text-ansar-gold font-semibold mb-3">
                        Global Business Initiative
                    </p>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-ansar-text-dark mb-5">
                        Lucky International Trade Services
                    </h2>
                    <p className="text-ansar-text-dark/65 max-w-2xl mx-auto leading-relaxed">
                        Lucky International Trade Services is a multi-industry business initiative focused on
                        international trade, consulting, and enterprise solutions. The organization operates
                        across multiple markets, supporting businesses with scalable services and strategic
                        partnerships.
                    </p>
                </motion.div>

                {/* ════════════════════════════════════════════
            BLOCK 1 — About Lucky International
        ════════════════════════════════════════════ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-28">

                    {/* Left: Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 shadow-xl">
                            <img
                                src={luckyTradeImg}
                                alt="Global Trade and Logistics"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>

                        {/* Floating badge */}
                        <div className="mt-4 sm:absolute sm:-bottom-5 sm:left-8 sm:right-8 bg-ansar-purple-midnight/90 backdrop-blur-xl border border-white/10 p-5 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-ansar-gold/20 flex items-center justify-center shrink-0">
                                    <Globe2 size={18} className="text-ansar-gold" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Portfolio Initiative</p>
                                    <p className="text-white text-sm font-semibold">Multi-Industry Global Business</p>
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
                        <p className="text-xs tracking-[0.3em] uppercase text-ansar-gold font-semibold mb-2">
                            About Lucky International
                        </p>
                        <h3 className="text-3xl font-heading font-bold text-ansar-text-dark mb-5">
                            Global Business Initiative
                        </h3>

                        <p className="text-ansar-text-dark/70 leading-relaxed mb-4">
                            Lucky International Trade Services supports business expansion through global trade,
                            technology solutions, and enterprise consulting. The initiative focuses on building
                            long-term partnerships and delivering efficient services across multiple industries.
                        </p>
                        <p className="text-ansar-text-dark/70 leading-relaxed mb-8">
                            With experience in international markets, the organization helps companies navigate
                            global trade operations, logistics management, and digital business solutions.
                        </p>

                        {/* Highlight Points */}
                        <ul className="space-y-3">
                            {highlights.map((point, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                                    className="flex items-center gap-3 text-sm text-ansar-text-dark/80"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold shrink-0" />
                                    {point}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* ════════════════════════════════════════════
            BLOCK 2 — Services Portfolio
        ════════════════════════════════════════════ */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <p className="text-xs tracking-[0.35em] uppercase text-ansar-gold font-semibold mb-2">
                        Business Services
                    </p>
                    <h3 className="text-3xl font-heading font-bold text-ansar-text-dark">
                        Services
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="p-7 rounded-2xl border border-gray-200 bg-white hover:border-ansar-purple/30 hover:shadow-xl transition-all cursor-default"
                        >
                            {/* Floating icon */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                                className="w-12 h-12 rounded-xl bg-ansar-purple/8 flex items-center justify-center mb-5"
                            >
                                <service.icon size={22} className="text-ansar-gold" />
                            </motion.div>

                            <h4 className="text-lg font-heading font-bold text-ansar-text-dark mb-2">
                                {service.title}
                            </h4>
                            <p className="text-sm text-ansar-text-dark/65 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
