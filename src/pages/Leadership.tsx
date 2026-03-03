import PageWrapper from '../components/layout/PageWrapper';
import ChairmanSection from '../sections/leadership/ChairmanSection';
import StrategicPartnersSection from '../sections/leadership/StrategicPartnersSection';
import GovernanceIntroSection from '../sections/governance/GovernanceIntroSection';
import ComplianceFeaturesSection from '../sections/governance/ComplianceFeaturesSection';

export default function Leadership() {
    return (
        <PageWrapper title="Leadership & Governance" description="Leadership profile of Dr. Advocate S. Ansar Ali, Chairman & Founder, and the governance framework of Ansar Group.">
            <ChairmanSection />
            <StrategicPartnersSection />
            <GovernanceIntroSection />
            <ComplianceFeaturesSection />
        </PageWrapper>
    );
}
