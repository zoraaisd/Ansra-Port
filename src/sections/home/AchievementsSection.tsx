import { motion } from 'framer-motion';
import { TrendingUp, Globe, Briefcase, Shield } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';

const achievements = [
    {
  icon: <TrendingUp size={28} />,
  title: 'Entrepreneurial Expansion',
  description: 'Successful establishment and expansion of multi-sector enterprises across hospitality, technology, manpower services, and industrial trade under the Kenseie Group ecosystem.',
},
    {
        icon: <Globe size={28} />,
        title: 'International Leadership Engagement',
        description: 'Participation and leadership involvement in international Tamil community initiatives and Malaysian institutional forums.',
    },
    {
        icon: <Briefcase size={28} />,
        title: 'Entrepreneurial Leadership',
        description: 'More than 15 years of entrepreneurial leadership across hospitality, technology, manpower services, and industrial trade sectors.',
    },
    {
        icon: <Shield size={28} />,
        title: 'Institutional Governance',
        description: 'Development of a structured multi-sector enterprise operating under clear governance frameworks, regulatory compliance, and long-term growth strategies.',
    },
];

export default function AchievementsSection() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-ansar-purple/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    subtitle="Milestones & Honours"
                    title="Achievements & Recognition"
                    alignment="center"
                    className="max-w-2xl mx-auto"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                    {achievements.map((a, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.12 }}
                            className="group flex gap-6 p-8 rounded-2xl border border-ansar-purple/10 bg-ansar-lavender/60
                         hover:shadow-xl hover:shadow-ansar-purple/10 hover:border-ansar-gold/30 hover:-translate-y-1
                         transition-all duration-300"
                        >
                            <div className="shrink-0 w-14 h-14 rounded-xl bg-ansar-purple/10 text-ansar-purple-light
                              flex items-center justify-center group-hover:bg-ansar-gold/10 group-hover:text-ansar-gold
                              transition-all duration-300">
                                {a.icon}
                            </div>
                            <div>
                                <div className="h-[2px] w-10 bg-ansar-gold rounded mb-3" />
                                <h3 className="font-heading text-xl font-bold text-ansar-text-dark mb-2">{a.title}</h3>
                                <p className="text-sm text-ansar-text-dark/70 leading-relaxed">{a.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
