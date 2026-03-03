import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight } from 'lucide-react';
import SectionHeader from '../../components/ui/SectionHeader';

export default function VisionPreviewSection() {
    return (
        <section className="py-32 relative overflow-hidden bg-ansar-purple-midnight">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-ansar-purple/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-ansar-purple to-ansar-navy-800 border border-white/10 mb-8 shadow-2xl shadow-ansar-purple/20"
                >
                    <Globe size={40} className="text-white" />
                </motion.div>

                <SectionHeader
                    subtitle="Looking Ahead"
                    title="Strategic Vision 2026–2030"
                    alignment="center"
                    className="mb-8"
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl text-ansar-text-soft max-w-2xl mx-auto mb-12 font-light leading-relaxed"
                >
                    National franchise expansion, strengthening AI enterprise solutions, expanding international services, and generative employment across multiple regions.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Link to="/vision" className="btn-primary inline-flex items-center">
                        Read Our 2030 Vision
                        <ArrowRight size={18} className="ml-2" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
