import PageWrapper from '../components/layout/PageWrapper';
import GovernanceIntroSection from '../sections/governance/GovernanceIntroSection';
import ComplianceFeaturesSection from '../sections/governance/ComplianceFeaturesSection';

export default function Governance() {
    return (
        <PageWrapper title="Governance & Compliance" description="Financial audit systems, legal compliance monitoring, and internal controls at Ansar Group.">
            <GovernanceIntroSection />
            <ComplianceFeaturesSection />
        </PageWrapper>
    );
}
