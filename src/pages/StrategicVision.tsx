import PageWrapper from '../components/layout/PageWrapper';
import VisionTimelineSection from '../sections/about/VisionTimelineSection';
import EmploymentBannerSection from '../sections/about/EmploymentBannerSection';

export default function StrategicVision() {
    return (
        <PageWrapper title="Strategic Vision 2026-2030" description="Ansar Group's roadmap for franchise expansion, AI integration, and global growth.">
            <VisionTimelineSection />
            <EmploymentBannerSection />
        </PageWrapper>
    );
}
