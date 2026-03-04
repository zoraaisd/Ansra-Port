import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import SectionHeader from '../../components/ui/SectionHeader';

const dataPoints = [
    { year: '2021', label: 'Corporate foundation' },
    { year: '2023', label: 'Brand expansion across hospitality and leisure sectors' },
    { year: '2025', label: 'Technology ecosystem development through Zora Global AI' },
    { year: '2027', label: 'AI infrastructure and enterprise software expansion' },
    { year: '2030', label: 'Global enterprise network across multiple sectors' },
];

const yPositions = [85, 68, 50, 30, 10];

const CHART_W = 800;
const CHART_H = 280;
const PAD_X = 60;
const PAD_Y = 30;

function getXY(i: number) {
    const usableW = CHART_W - PAD_X * 2;
    const usableH = CHART_H - PAD_Y * 2;
    const x = PAD_X + (i / (dataPoints.length - 1)) * usableW;
    const y = PAD_Y + (yPositions[i] / 100) * usableH;
    return { x, y };
}

const points = dataPoints.map((_, i) => getXY(i));

const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const prev = points[i - 1];
    const cpX = (prev.x + p.x) / 2;
    return `${acc} C${cpX},${prev.y} ${cpX},${p.y} ${p.x},${p.y}`;
}, '');

const areaD = `${pathD} L${points[points.length - 1].x},${CHART_H - PAD_Y} L${points[0].x},${CHART_H - PAD_Y} Z`;

export default function GrowthProjectionSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const [tooltip, setTooltip] = useState<number | null>(null);

    return (
        <section className="py-24 bg-ansar-purple-midnight relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-ansar-purple-light/10 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    subtitle="Strategic Roadmap"
                    title="Enterprise Growth Outlook"
                    alignment="center"
                    titleColor="text-white"
                    className="max-w-2xl mx-auto"
                />

                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="mt-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
                >
                    <p className="text-center text-ansar-gold/80 text-xs uppercase tracking-[0.2em] mb-6 font-semibold">
                        Projected Enterprise Growth (2021 – 2030)
                    </p>

                    {/* Relative wrapper so the HTML tooltip is positioned relative to this box */}
                    <div className="relative" style={{ minWidth: 320 }}>
                        <svg
                            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                            className="w-full block"
                        >
                            <defs>
                                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="#4C1D95" />
                                    <stop offset="100%" stopColor="#D4AF37" />
                                </linearGradient>
                                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.25" />
                                    <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
                                </linearGradient>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="3" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Grid lines */}
                            {[0, 25, 50, 75, 100].map((pct) => {
                                const y = PAD_Y + (pct / 100) * (CHART_H - PAD_Y * 2);
                                return (
                                    <line
                                        key={pct}
                                        x1={PAD_X} y1={y}
                                        x2={CHART_W - PAD_X} y2={y}
                                        stroke="rgba(255,255,255,0.06)"
                                        strokeWidth={1}
                                    />
                                );
                            })}

                            {/* Area fill */}
                            {inView && (
                                <motion.path
                                    d={areaD}
                                    fill="url(#areaGrad)"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 1.2, delay: 0.3 }}
                                />
                            )}

                            {/* Growth line */}
                            {inView && (
                                <motion.path
                                    d={pathD}
                                    fill="none"
                                    stroke="url(#lineGrad)"
                                    strokeWidth={3}
                                    strokeLinecap="round"
                                    filter="url(#glow)"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.6, ease: 'easeInOut' }}
                                />
                            )}

                            {/* Data nodes */}
                            {points.map((p, i) => (
                                <g
                                    key={i}
                                    onMouseEnter={() => setTooltip(i)}
                                    onMouseLeave={() => setTooltip(null)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {inView && (
                                        <motion.circle
                                            cx={p.x} cy={p.y} r={7}
                                            fill="#D4AF37"
                                            stroke="rgba(255,255,255,0.3)"
                                            strokeWidth={2}
                                            filter="url(#glow)"
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.4, delay: 0.8 + i * 0.15 }}
                                        />
                                    )}
                                    {/* Larger transparent hit area */}
                                    <circle cx={p.x} cy={p.y} r={22} fill="transparent" />

                                    {/* Year label */}
                                    <text
                                        x={p.x} y={CHART_H - 4}
                                        textAnchor="middle"
                                        fill="rgba(255,255,255,0.5)"
                                        fontSize={11}
                                        fontFamily="Inter, sans-serif"
                                    >
                                        {dataPoints[i].year}
                                    </text>
                                </g>
                            ))}
                        </svg>

                        {/* ── HTML Tooltip — lives outside SVG to avoid clipping ── */}
                        <AnimatePresence>
                            {tooltip !== null && (() => {
                                const p = points[tooltip];
                                // Convert SVG coords → % of the rendered SVG element
                                const xPct = (p.x / CHART_W) * 100;
                                const yPct = (p.y / CHART_H) * 100;
                                // Clamp x so the 208px-wide card stays within the box
                                const clampedX = Math.min(Math.max(xPct, 15), 85);

                                return (
                                    <motion.div
                                        key={tooltip}
                                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 4, scale: 0.94 }}
                                        transition={{ duration: 0.16, ease: 'easeOut' }}
                                        className="absolute pointer-events-none z-30"
                                        style={{
                                            left: `${clampedX}%`,
                                            top: `${yPct}%`,
                                            transform: 'translate(-50%, calc(-100% - 14px))',
                                            width: 208,
                                        }}
                                    >
                                        {/* Card */}
                                        <div className="bg-[#1E1B2E] border border-ansar-gold/50 rounded-xl px-4 py-3 shadow-2xl shadow-black/60">
                                            <p className="text-ansar-gold text-[11px] font-bold tracking-widest mb-1.5">
                                                {dataPoints[tooltip].year}
                                            </p>
                                            <p className="text-white/80 text-[11px] leading-relaxed">
                                                {dataPoints[tooltip].label}
                                            </p>
                                        </div>
                                        {/* Arrow */}
                                        <div className="flex justify-center -mt-[5px]">
                                            <div
                                                className="bg-[#1E1B2E] border-r border-b border-ansar-gold/50 rotate-45"
                                                style={{ width: 10, height: 10 }}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })()}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}