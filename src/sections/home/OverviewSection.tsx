import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Building2 } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';

const features = [
    {
        icon: <Building2 size={32} />,
        title: "Structured Hierarchies",
        desc: "Robust internal controls ensuring operational excellence across all enterprise verticals."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Regulatory Compliance",
        desc: "Unwavering commitment to legal frameworks, financial audits, and transparency."
    },
    {
        icon: <TrendingUp size={32} />,
        title: "Risk-Assessed Expansion",
        desc: "Strategic investments focused on sustainable, long-term institutional growth."
    }
];

export default function OverviewSection() {
    return (
        <section className="py-32 relative z-10 bg-ansar-lavender">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    subtitle="Corporate Overview"
                    title="A Multi-Sector Enterprise Driven by Ethical Leadership."
                    alignment="center"
                    className="max-w-4xl mx-auto"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="p-8 rounded-2xl glass-card border border-white/5 hover:border-ansar-purple/30 group"
                        >
                            <div className="w-16 h-16 rounded-xl bg-ansar-purple/10 text-ansar-purple-light flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-ansar-purple/20 transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-heading font-bold mb-3 text-ansar-text-dark">{feature.title}</h3>
                            <p className="text-ansar-text-dark/80 leading-relaxed text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
