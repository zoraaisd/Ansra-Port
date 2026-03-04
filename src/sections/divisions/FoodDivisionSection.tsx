import { motion } from 'framer-motion';
import { ExternalLink, Target, Layers } from 'lucide-react';

import snooker from '../../assets/snookers3.webp';
import dipdash from '../../assets/dip5.webp';
import foodIcon from "../../assets/Kensie-logo.webp";

/* Brand Logos */
import dipLogo from "../../assets/DipDash-logo.webp";
import snookerLogo from "../../assets/snookers-logo.webp";
import gameLogo from "../../assets/Gow-logo.webp";

// ─── FOOD & HOSPITALITY DIVISION ─────────────────────────────────────────────

const BRAND_URLS = {
    dipAndDash: "https://www.dipanddash.com/",
    snookers: "https://147-snooker.netlify.app/",
    gameOfWar: "https://147-snooker.netlify.app/",
};

const brands = [
    {
        name: "Dip & Dash",
        tagline: "Premium Burger & QSR Brand",
        url: BRAND_URLS.dipAndDash,
        image: dipdash,
        logo: dipLogo,
        highlights: [
            "National franchise expansion — 50 outlets by FY 2026",
            "Centralized supply chain structure",
            "SOP-driven operational model",
            "Tech-integrated POS & analytics"
        ]
    },
    {
        name: "Snookers",
        tagline: "Premium Cue Sports & Leisure Entertainment",
        url: BRAND_URLS.snookers,
        image: snooker,
        logo: snookerLogo,
        highlights: [
            "Structured membership model",
            "Lifestyle-focused recreational format",
            "City-level cluster expansion strategy",
            "Premium ambiance and facility standards"
        ]
    },
    {
        name: "Game of War",
        tagline: "Competitive Gaming & Console Arena",
        url: BRAND_URLS.gameOfWar,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
        logo: gameLogo,
        highlights: [
            "Esports-ready gaming infrastructure",
            "Youth-focused engagement model",
            "Integrated F&B revenue hybrid",
            "Competitive tournament hosting capability"
        ]
    }
];

export default function FoodDivisionSection() {
    return (
        <section id="food" className="py-24 bg-white relative scroll-mt-24">

            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ansar-purple/3 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Division Header */}
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center">
                        <img
                            src={foodIcon}
                            alt="Food Division Icon"
                            className="w-20 h-20 object-contain"
                        />
                    </div>

                    <div>
                        <p className="text-xs tracking-[0.3em] uppercase text-ansar-gold font-semibold">
                            Food & Hospitality Division
                        </p>

                        <h2 className="text-3xl font-heading font-bold text-ansar-text-dark">
                            Kensei Lounge
                        </h2>
                    </div>
                </div>

                <p className="text-ansar-text-dark/70 max-w-3xl leading-relaxed mb-4 sm:ml-16">
                    A structured F&B enterprise operating premium lifestyle dining and entertainment formats.
                    Operating since 2021 under Kensie Holdings, the division manages three distinct consumer
                    brands, each with independent operational frameworks.
                </p>

                <div className="flex items-center gap-3 sm:ml-16 mb-16">

                    <Layers size={14} className="text-ansar-gold" />
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        3 Operating Brands
                    </span>

                    <span className="text-gray-300">·</span>

                    <Target size={14} className="text-ansar-gold" />
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        50 Outlets Target FY 2026
                    </span>

                </div>

                {/* Brand Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {brands.map((brand, i) => (

                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-ansar-purple/30 transition-all"
                        >

                            {/* Brand Image */}
                            <div className="relative aspect-[16/9] overflow-hidden">

                                <img
                                    src={brand.image}
                                    alt={brand.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                {/* Floating Brand Logo */}
                                <motion.div
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="absolute top-4 right-4"
                                >
                                    <img
                                        src={brand.logo}
                                        alt={`${brand.name} logo`}
                                        className="w-10 h-10 object-contain drop-shadow-lg"
                                    />
                                </motion.div>

                                {/* Brand Title */}
                                <div className="absolute bottom-4 left-4">
                                    <h3 className="text-xl font-heading font-bold text-white">
                                        {brand.name}
                                    </h3>

                                    <p className="text-xs text-ansar-gold tracking-wide">
                                        {brand.tagline}
                                    </p>
                                </div>

                            </div>

                            {/* Brand Details */}
                            <div className="p-6">

                                <ul className="space-y-3 mb-6">

                                    {brand.highlights.map((h, j) => (
                                        <li key={j} className="flex items-start text-sm text-ansar-text-dark/80">
                                            <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold mt-1.5 mr-3 shrink-0" />
                                            <span>{h}</span>
                                        </li>
                                    ))}

                                </ul>

                                <a
                                    href={brand.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-ansar-purple-light hover:text-ansar-gold transition-colors"
                                >
                                    Visit Website <ExternalLink size={14} />
                                </a>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}