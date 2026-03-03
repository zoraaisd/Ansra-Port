import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';
import chairmanImage from "../../assets/ansar.png"; // adjust path if needed

export default function ChairmanSection() {
    return (
        <section className="py-24 relative bg-white overflow-hidden">
            {/* Abstract Backgrounds */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-ansar-purple/5 rounded-full blur-[100px] opacity-30 transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-ansar-purple/5 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    subtitle="Executive Profile"
                    title="Visionary Leadership."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative"
                    >
                        <div className="sticky top-32">
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-10">

    {/* Chairman Image */}
    <img
        src={chairmanImage}
        alt="Dr. Advocate S. Ansar Ali"
        className="absolute inset-0 w-full h-full object-cover"
    />

    {/* Soft Gradient Overlay for Text Readability */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

    {/* Bottom Info Panel */}
    <div className="absolute inset-x-0 bottom-0 p-8 backdrop-blur-md bg-white/90 border-t border-white/20 z-20">
        <h2 className="text-3xl font-heading font-bold text-ansar-text-dark mb-2">
            Dr. Advocate S. Ansar Ali
        </h2>

        <p className="text-ansar-gold tracking-widest uppercase text-xs font-semibold mb-4">
            Chairman & Founder
        </p>

        <div className="flex gap-4 mt-6">
            <div className="flex flex-col">
                <span className="text-2xl font-bold text-ansar-text-dark">15+</span>
                <span className="text-xs text-gray-500">Years Leadership</span>
            </div>

            <div className="w-[1px] h-10 bg-gray-300" />

            <div className="flex flex-col">
                <span className="text-2xl font-bold text-ansar-text-dark">4</span>
                <span className="text-xs text-gray-500">Core Verticals</span>
            </div>
        </div>
    </div>
</div>
                                <div className="absolute inset-x-0 bottom-0 p-8 glass-card border-t border-white/10 bg-white/80 backdrop-blur-md z-20">
                                    <h2 className="text-3xl font-heading font-bold text-ansar-text-dark mb-2">Dr. Advocate S. Ansar Ali</h2>
                                    <p className="text-ansar-gold tracking-widest uppercase text-xs font-semibold mb-4">Chairman & Founder</p>
                                    <div className="flex gap-4 mt-6">
                                        <div className="flex flex-col">
                                            <span className="text-2xl font-bold text-ansar-text-dark">15+</span>
                                            <span className="text-xs text-gray-400">Years Leadership</span>
                                        </div>
                                        <div className="w-[1px] h-10 bg-gray-300" />
                                        <div className="flex flex-col">
                                            <span className="text-2xl font-bold text-ansar-text-dark">4</span>
                                            <span className="text-xs text-gray-400">Core Verticals</span>
                                        </div>
                                    </div>
                                </div>

                            {/* Decorative Badge */}
                            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-ansar-gold to-ansar-gold-light p-1 shadow-xl z-20 transform rotate-12">
                                <div className="w-full h-full rounded-full bg-white border border-ansar-gold flex items-center justify-center text-center p-2">
                                    <span className="text-[10px] uppercase font-bold text-ansar-gold leading-tight tracking-wider">Visionary<br />Founder</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-7 flex flex-col justify-center"
                    >
                        <Quote size={48} className="text-ansar-purple/30 mb-8" />

                        <h3 className="text-3xl font-heading font-light text-ansar-text-dark leading-relaxed mb-10">
                            <span className="text-ansar-lavender-highlight italic">"Growth without governance is a liability.</span> We scale our enterprises only when the legal, financial, and operational foundations are unshakeable."
                        </h3>

                        <div className="space-y-6 text-ansar-text-dark/80 leading-relaxed font-light text-lg">
                            <p>
                                As the founding Chairman of the Ansar Group of Companies, Dr. Advocate S. Ansar Ali brings a formidable blend of legal acumen and acute business strategy. His foundational philosophy dictates that enterprise scale must be preceded by rigorous operational discipline.
                            </p>
                            <p>
                                Holding a B.A., LL.B alongside qualifications in Hotel Management & Hospitality Supervision, he cultivated 15+ years of cross-sector entrepreneurial leadership. His strategy centers on long-term planning, institutional transparency, and sustainable capital stewardship.
                            </p>
                            <p>
                                Transitioning from a distinguished legal career to multi-sector entrepreneurship, he established internal controls, compliance moats, and structured hierarchies as the bedrock of the Group's expansion across F&B, Technology, Industrial Trading, and Manpower Services.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
