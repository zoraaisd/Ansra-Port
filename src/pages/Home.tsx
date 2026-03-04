import { useScroll, useTransform } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../sections/home/HeroSection';
import OverviewSection from '../sections/home/OverviewSection';
import DivisionsSection from '../sections/home/DivisionsSection';
import CorporateInsightsSection from '../sections/home/CorporateInsightsSection';
import MilestonesSection from '../sections/home/MilestonesSection';
import AchievementsSection from '../sections/home/AchievementsSection';
import GrowthProjectionSection from '../sections/home/GrowthProjectionSection';
import StrategicCTASection from '../sections/home/StrategicCTASection';

export default function Home() {
    const { scrollYProgress } = useScroll();
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <PageWrapper title="Home" description="Ansar Group of Companies - Institutional Excellence. Ethical Leadership. Sustainable Growth.">
            <HeroSection heroY={heroY} heroOpacity={heroOpacity} />
            <OverviewSection />
            <DivisionsSection />
            <CorporateInsightsSection />
            <MilestonesSection />
            <AchievementsSection />
            <GrowthProjectionSection />
            <StrategicCTASection />
        </PageWrapper>
    );
}
