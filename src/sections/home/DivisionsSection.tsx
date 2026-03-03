import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeader from "../../components/ui/SectionHeader";
import DivisionCard from "../../components/ui/DivisionCard";

const divisions = [
    {
        title: "Kensei Lounge",
        description:
            "Kensei Lounge with Operating 147 Snooker Lounge and Dip & Dash QSRs.",
        image:
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop",
        link: "/divisions#food",
        delay: 0.1,
    },
    {
        title: "Zora Global AI",
        description:
            "Zora Global AI Technologies Pvt. Ltd. Developing AI-enabled enterprise systems and software.",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
        link: "/divisions#tech",
        delay: 0.2,
    },
    {
        title: "Optimus Global",
        description:
            "Optimus Global Manpower Pvt. Ltd. & Optimus Overseas Educational Consultant.",
        image:
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
        link: "/divisions#international",
        delay: 0.3,
    },
    {
        title: "A.S. Traders",
        description:
            "A.S. Traders. Scalable industrial lubricant distribution and timber trading operations.",
        image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
        link: "/divisions#trading",
        delay: 0.4,
    },
];

export default function DivisionsSection() {
    return (
        <section className="py-32 relative bg-white border-y border-white/5">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-ansar-purple/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <SectionHeader
                        subtitle="Our Portfolio"
                        title="Enterprise Divisions"
                        className="mb-0 text-ansar-text-dark"
                    />

                    <Link
                        to="/divisions"
                        className="text-ansar-gold hover:text-ansar-gold-light font-medium tracking-wide uppercase text-sm flex items-center transition-colors pb-2"
                    >
                        View All Divisions
                        <ArrowRight size={16} className="ml-2" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {divisions.map((d) => (
                        <DivisionCard
                            key={d.link}
                            title={d.title}
                            description={d.description}
                            image={d.image}
                            link={d.link}
                            delay={d.delay}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}