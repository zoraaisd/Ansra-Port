import { motion } from 'framer-motion';

export default function PhilosophySection() {
    const missionPoints = [
        "Institutionalize each business vertical with structured governance systems.",
        "Develop nationally recognized consumer and enterprise brands.",
        "Expand through sustainable and compliance-driven frameworks.",
        "Maintain integrity, transparency, and regulatory discipline in all operations."
    ];

    return (
        <section className="py-24 relative bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden glass-card p-2 border border-white/10">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
                                alt="Corporate Office"
                                className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                        {/* Decorative floating stats box */}
                        <div className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-xl border border-white/10 shadow-2xl bg-ansar-purple-midnight/90 backdrop-blur-xl">
                            <div className="text-4xl font-heading font-bold text-ansar-gold mb-1">4+</div>
                            <div className="text-sm font-semibold tracking-wider text-gray-300 uppercase">Core Divisions</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-3xl font-heading font-bold text-ansar-text-dark mb-6">Our Corporate Mission</h3>
                        <ul className="space-y-4 mb-8 text-ansar-text-dark/80 leading-relaxed font-light">
                            {missionPoints.map((point, i) => (
                                <li key={i} className="flex items-start">
                                    <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold mt-2 mr-4 shrink-0" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                            <div className="border-l-2 border-ansar-purple pl-4">
                                <h4 className="text-ansar-text-dark font-semibold mb-1">Diversification</h4>
                                <p className="text-sm text-ansar-text-dark/80">Cross-sector stability</p>
                            </div>
                            <div className="border-l-2 border-ansar-gold pl-4">
                                <h4 className="text-ansar-text-dark font-semibold mb-1">Scalability</h4>
                                <p className="text-sm text-gray-500">Designed for rapid growth</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
