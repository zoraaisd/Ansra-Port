import { motion } from 'framer-motion';
import { Building, Shield, Scale, Target, Award, Navigation } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';

const foundationPillars = [
    {
        icon: <Building size={24} />,
        title: "Structured Hierarchies",
        description: "Rigorous organizational frameworks that define clear lines of reporting, responsibility, and accountability across all corporate entities."
    },
    {
        icon: <Shield size={24} />,
        title: "Regulatory Compliance Systems",
        description: "Regulatory and statutory compliance systems ensuring every operational move is ethically and legally sound."
    },
    {
        icon: <Scale size={24} />,
        title: "Financial Oversight Mechanisms",
        description: "Stringent internal auditing, capital allocation strategies, and fiscal discipline to maximize shareholder and stakeholder value."
    },
    {
        icon: <Target size={24} />,
        title: "Risk-Assessed Expansion",
        description: "Risk-assessed expansion models determining feasibility and risk preceding all market entry and franchise rollout initiatives."
    },
    {
        icon: <Award size={24} />,
        title: "Ethical Leadership Framework",
        description: "Ethical leadership and transparent management principles instilled by the Chairman."
    },
    {
        icon: <Navigation size={24} />,
        title: "Standardized Operations",
        description: "Standardized operating procedures ensuring sustainable longevity and consistent growth over short-term gains."
    }
];

export default function FoundationSection() {
    return (
        <section className="py-24 relative bg-ansar-lavender">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    subtitle="The Ansar Standard"
                    title="Institutional Foundation"
                    alignment="center"
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {foundationPillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-card p-8 border border-white/5 relative group overflow-hidden"
                        >
                            {/* Glow effect on hover */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-ansar-purple/10 blur-[50px] transform group-hover:bg-ansar-purple/20 transition-all duration-500 rounded-full" />

                            <div className="w-14 h-14 rounded-full bg-ansar-purple/10 border border-white/10 flex items-center justify-center mb-6 text-ansar-gold relative z-10 group-hover:scale-110 transition-transform">
                                {pillar.icon}
                            </div>
                            <h3 className="text-xl font-heading font-semibold text-ansar-text-dark mb-4 relative z-10">{pillar.title}</h3>
                            <p className="text-sm text-ansar-text-dark/80 leading-relaxed relative z-10">{pillar.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
