import PageWrapper from '../components/layout/PageWrapper';
import AboutHeroSection from '../sections/about/AboutHeroSection';
import PhilosophySection from '../sections/about/PhilosophySection';
import FoundationSection from '../sections/about/FoundationSection';
import VisionTimelineSection from '../sections/about/VisionTimelineSection';
import EmploymentBannerSection from '../sections/about/EmploymentBannerSection';

export default function About() {
    return (
        <PageWrapper title="Corporate Overview" description="Corporate overview, institutional foundation, and strategic vision of Ansar Group of Companies.">
            <AboutHeroSection />
            <PhilosophySection />
            <FoundationSection />
            <VisionTimelineSection />
            <EmploymentBannerSection />
        </PageWrapper>
    );
}
