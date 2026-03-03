// import { motion } from 'framer-motion';
// import { Coffee, Cpu, Globe2, Briefcase } from 'lucide-react';

// const divisions = [
//     {
//         id: "food",
//         name: "Kensei Lounge",
//         category: "Food & Hospitality",
//         icon: <Coffee size={40} />,
//         image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop",
//         description: "Driving culinary excellence and premium leisure experiences across strategic metropolitan locations.",
//         highlights: [
//             "147 Snooker Lounge: Premium recreational hospitality concept",
//             "Dip & Dash: Premium Burger & Quick Service Restaurant (QSR)",
//             "Target: 50 operational outlets by FY 2026",
//             "Centralized quality control and ethical sourcing"
//         ]
//     },
//     {
//         id: "tech",
//         name: "Zora Global AI Technologies Pvt. Ltd.",
//         category: "Technology & Digital Innovation",
//         icon: <Cpu size={40} />,
//         image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
//         description: "Developing scalable, intelligent enterprise systems and pushing the boundaries of applied artificial intelligence.",
//         highlights: [
//             "Enterprise software development",
//             "AI-enabled systems and automation platforms",
//             "Scalable digital infrastructure solutions",
//             "Proprietary predictive analytics engines"
//         ],
//         reverse: true
//     },
//     {
//         id: "international",
//         name: "Optimus Global Manpower Pvt. Ltd.",
//         category: "International Services",
//         icon: <Globe2 size={40} />,
//         image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
//         description: "Facilitating global mobility, specializing in workforce deployment and premier overseas educational consulting.",
//         highlights: [
//             "International manpower solutions",
//             "Optimus Overseas Educational Consultant services",
//             "Rigorous cross-border compliance mechanisms",
//             "End-to-end relocation and placement support"
//         ]
//     },
//     {
//         id: "trading",
//         name: "A.S. Traders",
//         category: "Trading & Industrial",
//         icon: <Briefcase size={40} />,
//         image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
//         description: "Managing robust supply chains and industrial procurement at a localized and international scale.",
//         highlights: [
//             "Industrial lubricant distribution",
//             "Timber trading operations",
//             "Optimized logistics and inventory management",
//             "Diversified commodities portfolio"
//         ],
//         reverse: true
//     }
// ];

// export default function DivisionsListSection() {
//     return (
//         <section className="py-20 bg-ansar-lavender border-b border-white/5 relative">
//             <div className="absolute inset-0 bg-hero-pattern opacity-30 pointer-events-none" />

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-32">
//                 {divisions.map((division) => (
//                     <div
//                         key={division.id}
//                         id={division.id}
//                         className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center scroll-mt-32 ${division.reverse ? 'lg:flex-row-reverse' : ''}`}
//                     >
//                         <motion.div
//                             initial={{ opacity: 0, x: division.reverse ? 50 : -50 }}
//                             whileInView={{ opacity: 1, x: 0 }}
//                             viewport={{ once: true, margin: "-100px" }}
//                             transition={{ duration: 0.8 }}
//                             className={division.reverse ? 'lg:order-2' : ''}
//                         >
//                             <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-ansar-purple/10 border border-ansar-purple/20 text-ansar-purple-light font-semibold tracking-wide text-xs uppercase mb-6">
//                                 {division.icon}
//                                 {division.category}
//                             </div>

//                             <h2 className="text-4xl md:text-5xl font-heading font-bold text-ansar-text-dark mb-6">
//                                 {division.name}
//                             </h2>

//                             <p className="text-ansar-text-dark/80 text-lg leading-relaxed mb-8">
//                                 {division.description}
//                             </p>

//                             <ul className="space-y-4">
//                                 {division.highlights.map((highlight, i) => (
//                                     <li key={i} className="flex items-start text-ansar-text-dark/80">
//                                         <div className="w-1.5 h-1.5 rounded-full bg-ansar-gold mt-2 mr-4 shrink-0" />
//                                         <span className="leading-snug">{highlight}</span>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </motion.div>

//                         <motion.div
//                             initial={{ opacity: 0, scale: 0.95 }}
//                             whileInView={{ opacity: 1, scale: 1 }}
//                             viewport={{ once: true, margin: "-100px" }}
//                             transition={{ duration: 0.8, delay: 0.2 }}
//                             className={`relative aspect-[4/3] rounded-2xl overflow-hidden glass-card p-2 border border-white/10 ${division.reverse ? 'lg:order-1' : ''}`}
//                         >
//                             <img
//                                 src={division.image}
//                                 alt={division.name}
//                                 className="w-full h-full object-cover rounded-xl"
//                             />
//                             <div className="absolute inset-2 rounded-xl bg-gradient-to-t from-[#F9FAFB] via-transparent to-transparent opacity-80" />
//                         </motion.div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }
