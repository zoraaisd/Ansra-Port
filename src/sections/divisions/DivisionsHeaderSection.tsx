import SectionHeader from '../../components/ui/SectionHeader';

export default function DivisionsHeaderSection() {
    return (
        <section className="pt-24 pb-16 bg-white relative border-b border-white/5">
            {/* Subtle background glow */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-ansar-purple/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
                <SectionHeader
                    subtitle="Diverse Sectors. Unified Governance."
                    title="Our Enterprises"
                    alignment="center"
                />
                <p className="text-xl text-ansar-text-dark/80 font-light max-w-3xl leading-relaxed mt-[-20px]">
                    We build and acquire market-leading entities across highly regulated, capital-intensive, and rapid-growth sectors.
                </p>
            </div>
        </section>
    );
}
