import { motion, MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import chairmanImage from '../../assets/Founder.webp';

interface HeroSectionProps {
    heroY: MotionValue<number>;
    heroOpacity: MotionValue<number>;
}

export default function HeroSection({ heroY, heroOpacity }: HeroSectionProps) {
    return (
        <section className="relative lg:min-h-[90vh] flex items-center lg:overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-ansar-purple-midnight to-ansar-purple-dark z-0" />
            <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-ansar-purple-light/5 blur-[120px] rounded-full pointer-events-none z-0" />

            <motion.div
                style={{ y: heroY, opacity: heroOpacity }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-6 pb-10 lg:py-0"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-12 items-center">

                    {/* ════════════════════════════════════════════
                        RIGHT COLUMN (mobile: TOP)
                        Order: [1] Name badge  [2] Image
                        Only the name+image block is order-first.
                    ════════════════════════════════════════════ */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="order-first lg:order-last w-full flex flex-col items-center lg:block"
                    >
                        {/* 1. Name Badge — mobile only, sits ABOVE the image */}
                        <div className="lg:hidden text-center mb-4">
                            <p className="text-ansar-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-1">
                                Chairman &amp; Founder
                            </p>
                            <h1 className="text-white font-heading font-bold text-2xl sm:text-3xl leading-tight">
                                Dr. Advocate S. Ansar Ali
                            </h1>
                        </div>

                        {/* 2. Image */}
                        <div className="w-full mx-auto max-w-[200px] sm:max-w-[240px] lg:max-w-none">
                            <div className="relative w-full aspect-[3/4] sm:aspect-[3/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src={chairmanImage}
                                    alt="Dr. Advocate S. Ansar Ali"
                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                                {/* Gold Glow */}
                                <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-ansar-gold/20 blur-[120px] rounded-full" />
                            </div>
                        </div>
                    </motion.div>

                    {/* ════════════════════════════════════════════
                        LEFT COLUMN (mobile: BOTTOM — item 3)
                        Tagline, Designation, Headline, Desc, Buttons
                    ════════════════════════════════════════════ */}
                    <div className="order-last lg:order-first max-w-xl w-full">

                        {/* Tagline */}
                        <p className="text-xs tracking-[0.4em] uppercase text-ansar-gold mb-4 lg:mb-6">
                            Institutional • Governed • Strategic
                        </p>

                        {/* Chairman Name — desktop only (mobile has it above the image) */}
                        <h1 className="hidden lg:block text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-4">
                            Dr. Advocate S. Ansar Ali
                        </h1>

                        {/* Designation */}
                        <p className="text-base lg:text-lg text-ansar-lavender-highlight mb-6 lg:mb-8">
                            Chairman &amp; Founder, Kensei Group of Companies
                        </p>

                        {/* Core Statement */}
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-white mb-4 lg:mb-6">
                            Institutional Excellence.
                        </h2>

                        {/* Description */}
                        <p className="text-sm sm:text-base lg:text-lg text-ansar-text-soft leading-relaxed mb-8 lg:mb-10">
                            Building a structured multi-sector enterprise rooted in regulatory
                            discipline, operational governance, and sustainable long-term
                            expansion across hospitality, technology, international services,
                            and industrial trade.
                        </p>

                        {/* Buttons — side by side on ALL sizes, smaller padding on mobile */}
                        <div className="flex flex-nowrap gap-3">
                            <Link
                                to="/divisions"
                                className="btn-primary !px-4 !py-2.5 sm:!px-6 sm:!py-3 text-xs sm:text-sm whitespace-nowrap flex-1 text-center"
                            >
                                Explore Enterprises
                            </Link>
                            <Link
                                to="/about"
                                className="btn-outline !px-4 !py-2.5 sm:!px-6 sm:!py-3 text-xs sm:text-sm whitespace-nowrap flex-1 text-center"
                            >
                                Corporate Overview
                            </Link>
                        </div>
                    </div>

                </div>
            </motion.div>
        </section>
    );
}
