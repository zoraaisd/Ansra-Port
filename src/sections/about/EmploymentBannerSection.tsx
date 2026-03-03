import { motion } from 'framer-motion';
import SectionHeader from '../../components/ui/SectionHeader';

export default function EmploymentBannerSection() {
    return (
        <section className="py-24 relative bg-ansar-lavender border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <SectionHeader
                    subtitle="Social Impact"
                    title="Employment Generation"
                    alignment="center"
                    className="mb-8"
                />
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg text-ansar-text-dark/80 max-w-2xl mx-auto mb-12"
                >
                    Beyond financial metrics, the Ansar Group measures its success by its socioeconomic impact. By 2030, our combined enterprise expansion is projected to generate thousands of direct and indirect employment opportunities globally, fostering skill development and elevating community livelihoods in the regions we operate.
                </motion.p>
            </div>
        </section>
    );
}
