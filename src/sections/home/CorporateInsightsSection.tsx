import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeader from '../../components/ui/SectionHeader';

const metrics = [
    { value: 15, suffix: '+', label: 'Years of Leadership' },
    { value: 6, suffix: '+', label: 'Operating Brands' },
    { value: 4, suffix: '', label: 'Business Divisions' },
    { value: 50, suffix: '+', label: 'Target Franchise Expansion by 2026' },
    { value: 12, suffix: '+', label: 'International Service Reach (Countries)' },
    { value: 100, suffix: '+', label: 'Enterprise Clients Served' },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) return;
        let start = 0;
        const duration = 1600;
        const step = 16;
        const increment = target / (duration / step);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, step);
        return () => clearInterval(timer);
    }, [active, target]);

    return <span>{count}{suffix}</span>;
}

export default function CorporateInsightsSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-24 bg-ansar-purple-midnight relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-ansar-purple-light/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    subtitle="Enterprise Performance Indicators"
                    title="Corporate Insights"
                    alignment="center"
                    titleColor="text-white"
                    className="max-w-3xl mx-auto"
                />

                <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    {metrics.map((m, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="relative group p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm
                         hover:border-ansar-gold/40 hover:bg-ansar-purple-light/10 transition-all duration-300"
                        >
                            <div className="absolute top-0 left-8 h-[2px] w-12 bg-gradient-to-r from-ansar-gold to-transparent rounded-full" />
                            <p className="font-heading text-5xl font-bold text-white mb-2 tracking-tight">
                                <CountUp target={m.value} suffix={m.suffix} active={inView} />
                            </p>
                            <p className="text-ansar-gold text-xs uppercase tracking-[0.2em] font-semibold leading-relaxed">
                                {m.label}
                            </p>
                            <div className="absolute inset-0 rounded-2xl bg-ansar-purple-light/0 group-hover:bg-ansar-purple-light/5 transition-all duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
