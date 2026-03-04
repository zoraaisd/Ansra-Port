import { motion } from 'framer-motion';
import SectionHeader from '../../components/ui/SectionHeader';

const milestones = [
    { year: '2021', title: 'Foundation', description: 'Foundation of the Kenseie Group corporate structure.', projected: false },
    { year: '2022', title: 'Hospitality Launch', description: 'Launch of Kensei Food & Beverages Pvt. Ltd. and the first hospitality ventures.', projected: false },
    { year: '2023', title: 'Brand Expansion', description: 'Expansion of lifestyle entertainment brands including Snookers and Game of War.', projected: false },
    { year: '2024', title: 'Technology Formation', description: 'Formation of Zora Global AI Technologies Pvt. Ltd. to build enterprise technology solutions.', projected: false },
    { year: '2025', title: 'International Services', description: 'Launch of Optimus Global Manpower Pvt. Ltd. and Optimus Overseas Educational Consultant.', projected: false },
    { year: '2026', title: 'National Franchise Expansion', description: 'National franchise expansion targeting 50 Dip & Dash outlets.', projected: true },
];

export default function MilestonesSection() {
    return (
        <section className="py-24 bg-ansar-lavender relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    subtitle="Growth Timeline"
                    title="Corporate Milestones"
                    alignment="center"
                    className="max-w-2xl mx-auto"
                />

                {/* ── Mobile-first: single left-anchored timeline ─────────────── */}
                <div className="relative mt-4 md:hidden">
                    {/* Vertical gold line — left edge */}
                    <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-ansar-gold via-ansar-gold/50 to-transparent" />

                    <div className="space-y-8 pl-14">
                        {milestones.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="relative"
                            >
                                {/* Node */}
                                <div className="absolute -left-[2.35rem] top-4 flex flex-col items-center">
                                    <div className={`w-4 h-4 rounded-full border-2 ${m.projected ? 'border-ansar-gold bg-ansar-gold/20' : 'border-ansar-purple-light bg-ansar-purple-light'} shadow-md`} />
                                </div>

                                {/* Card */}
                                <div className="p-5 rounded-2xl bg-white border border-ansar-purple/10 shadow-sm hover:shadow-lg hover:border-ansar-gold/30 transition-all duration-300">
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-xs font-bold text-ansar-gold tracking-widest">{m.year}</span>
                                        <span className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${m.projected ? 'text-ansar-gold' : 'text-ansar-purple-light'}`}>
                                            · {m.projected ? 'Projected' : 'Achieved'}
                                        </span>
                                    </div>
                                    <h3 className="font-heading text-base font-bold text-ansar-text-dark mb-1">{m.title}</h3>
                                    <p className="text-sm text-ansar-text-dark/70 leading-relaxed">{m.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ── Desktop: alternating left/right timeline ─────────────────── */}
                <div className="relative mt-4 hidden md:block">
                    <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-ansar-gold via-ansar-gold/50 to-transparent -translate-x-1/2" />

                    <div className="space-y-12">
                        {milestones.map((m, i) => {
                            const isLeft = i % 2 === 0;
                            return (
                                <div key={i} className="relative flex items-start gap-0">
                                    {/* Left column */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: i * 0.08 }}
                                        className={`w-1/2 pr-10 ${isLeft ? 'block' : 'invisible'}`}
                                    >
                                        {isLeft && (
                                            <div className="ml-auto max-w-xs group">
                                                <div className="p-6 rounded-2xl bg-white border border-ansar-purple/10 shadow-sm hover:shadow-lg hover:border-ansar-gold/30 transition-all duration-300 text-right">
                                                    <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${m.projected ? 'text-ansar-gold' : 'text-ansar-purple-light'}`}>
                                                        {m.projected ? 'Projected' : 'Achieved'}
                                                    </span>
                                                    <h3 className="font-heading text-lg font-bold text-ansar-text-dark mt-1 mb-2">{m.title}</h3>
                                                    <p className="text-sm text-ansar-text-dark/70 leading-relaxed">{m.description}</p>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>

                                    {/* Center node */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: i * 0.08 + 0.15 }}
                                        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center z-10 top-4"
                                    >
                                        <div className={`w-5 h-5 rounded-full border-2 ${m.projected ? 'border-ansar-gold bg-ansar-gold/20' : 'border-ansar-purple-light bg-ansar-purple-light'} shadow-lg`} />
                                        <span className="mt-2 text-xs font-bold text-ansar-gold tracking-widest">{m.year}</span>
                                    </motion.div>

                                    {/* Right column */}
                                    <motion.div
                                        initial={{ opacity: 0, x: 30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: i * 0.08 }}
                                        className={`w-1/2 pl-10 ${!isLeft ? 'block' : 'invisible'}`}
                                    >
                                        {!isLeft && (
                                            <div className="max-w-xs group">
                                                <div className="p-6 rounded-2xl bg-white border border-ansar-purple/10 shadow-sm hover:shadow-lg hover:border-ansar-gold/30 transition-all duration-300">
                                                    <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${m.projected ? 'text-ansar-gold' : 'text-ansar-purple-light'}`}>
                                                        {m.projected ? 'Projected' : 'Achieved'}
                                                    </span>
                                                    <h3 className="font-heading text-lg font-bold text-ansar-text-dark mt-1 mb-2">{m.title}</h3>
                                                    <p className="text-sm text-ansar-text-dark/70 leading-relaxed">{m.description}</p>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
