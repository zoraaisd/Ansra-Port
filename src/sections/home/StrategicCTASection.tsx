import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HandshakeIcon } from 'lucide-react';

export default function StrategicCTASection() {
    return (
        <section className="py-24 relative overflow-hidden bg-ansar-purple-midnight">
            {/* Background gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4C1D95]/40 via-ansar-purple-midnight to-ansar-purple-midnight" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-ansar-purple-light/15 blur-[100px] rounded-full" />
                {/* Gold shimmer lines */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ansar-gold/30 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ansar-gold/30 to-transparent" />
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                {/* Gold icon */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-ansar-gold/30 bg-ansar-gold/10 text-ansar-gold mb-8 mx-auto"
                >
                    <HandshakeIcon size={28} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex items-center justify-center gap-4 mb-5"
                >
                    <div className="h-[1px] w-10 bg-ansar-gold/50" />
                    <span className="text-xs uppercase tracking-[0.25em] text-ansar-gold font-semibold">
                        Strategic Collaboration
                    </span>
                    <div className="h-[1px] w-10 bg-ansar-gold/50" />
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
                >
                    Build the Future with{' '}
                    <span className="bg-gradient-to-r from-ansar-gold-light to-ansar-gold bg-clip-text text-transparent">
                        Kenseie Group
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto mb-10"
                >
                    Kenseie Group continues to expand across hospitality, technology, international
                    services, and industrial trade. The organization welcomes strategic partnerships,
                    franchise collaborations, and institutional alliances that align with its long-term
                    vision of sustainable growth and enterprise excellence.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        to="/divisions"
                        className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl
                       bg-gradient-to-r from-ansar-gold to-ansar-gold-light text-ansar-text-dark
                       font-semibold text-sm tracking-wide
                       hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:-translate-y-0.5
                       transition-all duration-300"
                    >
                        Explore Enterprises
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                        to="/contact"
                        className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl
                       border border-white/20 text-white font-semibold text-sm tracking-wide
                       hover:bg-white/10 hover:border-white/40 hover:-translate-y-0.5
                       transition-all duration-300"
                    >
                        Contact Corporate Office
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
