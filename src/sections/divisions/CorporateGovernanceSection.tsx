import { motion } from 'framer-motion';
import { ShieldCheck, BarChart3, GitBranch, FileCheck, AlertTriangle, Landmark } from 'lucide-react';

// ─── CORPORATE GOVERNANCE SECTION ────────────────────────────────────────────
// Displayed at the bottom of the Divisions page as an institutional anchor.
// Shows the 6 governance pillars of Kensie Holdings.
// ─────────────────────────────────────────────────────────────────────────────

const pillars = [
    {
        icon: <Landmark size={28} />,
        title: "Holding-Company-Led Planning",
        desc: "Kensie provides centralized strategic oversight, ensuring cohesive direction across all four divisions."
    },
    {
        icon: <BarChart3 size={28} />,
        title: "Independent Financial Oversight",
        desc: "Multi-tiered financial auditing and independent board oversight ensure fiduciary accountability."
    },
    {
        icon: <GitBranch size={28} />,
        title: "Division-Level Autonomy",
        desc: "Each subsidiary operates with defined P&L authority, enabling agility without sacrificing governance."
    },
    {
        icon: <ShieldCheck size={28} />,
        title: "Centralized Compliance Monitoring",
        desc: "Group-wide regulatory tracking ensures all entities remain aligned with applicable legal frameworks."
    },
    {
        icon: <AlertTriangle size={28} />,
        title: "Risk Management Protocols",
        desc: "Structured risk identification, assessment, and mitigation processes applied across all operations."
    },
    {
        icon: <FileCheck size={28} />,
        title: "Structured Capital Allocation",
        desc: "Capital is deployed through an institutional approval framework tied to divisional performance metrics."
    }
];

export default function CorporateGovernanceSection() {
    return (
        <section className="py-28 bg-gradient-to-br from-[#1B1830] to-[#2A2550] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ansar-purple/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Title */}
                <div className="text-center mb-16">
                    <p className="text-xs tracking-[0.4em] uppercase text-ansar-gold mb-4">Kensie Holdings</p>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                        Corporate Governance Framework
                    </h2>
                    <p className="text-lg text-ansar-text-soft max-w-2xl mx-auto font-light leading-relaxed">
                        Every enterprise within Kensie Holdings operates under a unified governance architecture — combining institutional transparency, financial discipline, and regulatory rigour.
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pillars.map((pillar, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-ansar-gold/30 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-ansar-gold/10 text-ansar-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {pillar.icon}
                            </div>
                            <h3 className="text-lg font-heading font-bold text-white mb-3">{pillar.title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">{pillar.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
