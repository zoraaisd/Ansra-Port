import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';

export default function GovernanceIntroSection() {
    return (
        <section className="pt-24 pb-12 relative bg-white overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#F9FAFB] via-transparent to-transparent opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    subtitle="The Architecture of Trust"
                    title="Governance & Compliance"
                    className="mb-16"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl font-heading font-semibold text-ansar-text-dark mb-6">Our Non-Negotiable Standard</h3>
                        <p className="text-ansar-text-dark/80 leading-relaxed mb-6">
                            At the Ansar Group of Companies, corporate governance is not a secondary consideration—it is the foundational prerequisite for all enterprise activities. We operate on the principle that sustainable profitability is the direct result of uncompromising operational and financial discipline.
                        </p>
                        <p className="text-ansar-text-dark/80 leading-relaxed">
                            Our compliance framework is designed not merely to meet minimum legal thresholds, but to set industry benchmarks for corporate transparency, ethical labor practices, and flawless financial reporting. This architecture of trust is what makes us the preferred partner for international investors and governmental bodies alike.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative aspect-square max-h-[280px] sm:max-h-[400px] lg:max-h-[500px] rounded-full border border-white/10 p-8 glass-card flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#F9FAFB] to-transparent mx-auto w-full"
                    >
                        {/* Concentric circles representing layers of compliance */}
                        <div className="absolute inset-4 rounded-full border border-ansar-purple/20 animate-[spin_60s_linear_infinite]" />
                        <div className="absolute inset-16 rounded-full border border-ansar-gold/20 animate-[spin_40s_linear_infinite_reverse]" />
                        <div className="absolute inset-28 rounded-full border border-ansar-purple/30 animate-[spin_20s_linear_infinite]" />

                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-ansar-purple to-ansar-navy-900 border border-white/20 shadow-2xl shadow-ansar-purple/30 flex items-center justify-center z-10">
                            <ShieldAlert size={48} className="text-white" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
