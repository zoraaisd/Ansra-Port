import { motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert, FileText, Lock } from 'lucide-react';

const complianceFeatures = [
    {
        icon: <FileText size={32} />,
        title: "Defined Reporting Hierarchies",
        desc: "Clear organizational structures mapping responsibility, oversight, and decision-making protocols across all enterprise tiers."
    },
    {
        icon: <ShieldAlert size={32} />,
        title: "Financial Audit Systems",
        desc: "Multi-layered auditing protocols employing both internal review boards and top-tier external financial consulting firms to guarantee absolute transparency."
    },
    {
        icon: <Lock size={32} />,
        title: "Legal Compliance Monitoring",
        desc: "Continuous, automated monitoring of regional and international regulatory shifts, ensuring all operating companies remain ahead of requirements."
    },
    {
        icon: <CheckCircle2 size={32} />,
        title: "Documentation Standardization",
        desc: "Rigorous alignment of standard operating procedures, vendor agreements, and internal policies to minimize operational risk and variations."
    },
    {
        icon: <ShieldAlert size={32} />,
        title: "Internal Control Mechanisms",
        desc: "Checks and balances mapped across all financial and operational workflows to identify, assess, and mitigate risk before it materializes."
    },
    {
        icon: <Lock size={32} />,
        title: "Regulatory Alignment",
        desc: "Proactive engagement with industry regulators and governmental bodies to align expansion strategies with national developmental goals."
    }
];

export default function ComplianceFeaturesSection() {
    return (
        <section className="pb-24 relative bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {complianceFeatures.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-ansar-purple-light/50 hover:bg-gray-50/50 shadow-sm transition-all group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-ansar-purple/10 text-ansar-purple-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h4 className="text-xl font-heading font-bold text-ansar-text-dark mb-4">{feature.title}</h4>
                            <p className="text-ansar-text-dark/80 leading-relaxed text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
