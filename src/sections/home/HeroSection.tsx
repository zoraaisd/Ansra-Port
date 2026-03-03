import { motion, MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';

import chairmanImage from '../../assets/Founder.jpg';

interface HeroSectionProps {
    heroY: MotionValue<number>;
    heroOpacity: MotionValue<number>;
}

export default function HeroSection({ heroY, heroOpacity }: HeroSectionProps) {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-ansar-purple-midnight to-ansar-purple-dark z-0" />

            {/* Subtle background glow */}
            <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-ansar-purple-light/5 blur-[120px] rounded-full pointer-events-none z-0" />

            <motion.div
                style={{ y: heroY, opacity: heroOpacity }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-6"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <div className="max-w-xl">

                        {/* Tagline */}
                        <p className="text-xs tracking-[0.4em] uppercase text-ansar-gold mb-6">
                            Institutional • Governed • Strategic
                        </p>

                        {/* Chairman Name */}
                        <h1 className="text-5xl md:text-6xl font-heading font-bold text-white leading-tight mb-4">
                            Dr. Advocate S. Ansar Ali
                        </h1>

                        {/* Designation */}
                        <p className="text-lg text-ansar-lavender-highlight mb-8">
                            Chairman & Founder, Kensei Group of Companies
                        </p>

                        {/* Core Statement */}
                        <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white mb-6">
                            Institutional Excellence.
                        </h2>

                        {/* Description */}
                        <p className="text-lg text-ansar-text-soft leading-relaxed mb-10">
                            Building a structured multi-sector enterprise rooted in regulatory
                            discipline, operational governance, and sustainable long-term
                            expansion across hospitality, technology, international services,
                            and industrial trade.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <Link to="/divisions" className="btn-primary">
                                Explore Enterprises
                            </Link>

                            <Link to="/about" className="btn-outline">
                                Corporate Overview
                            </Link>
                        </div>

                    </div>


                    {/* Chairman Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">

                            {/* Chairman Image */}
                            <img
                                src={chairmanImage}
                                alt="Dr. Advocate S. Ansar Ali"
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            {/* Dark Overlay for readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                            {/* Gold Glow Accent */}
                            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-ansar-gold/20 blur-[120px] rounded-full" />

                        </div>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
}
