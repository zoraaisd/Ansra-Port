import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import HoldingCompanySection from '../sections/divisions/HoldingCompanySection';
import FoodDivisionSection from '../sections/divisions/FoodDivisionSection';
import TechDivisionSection from '../sections/divisions/TechDivisionSection';
import InternationalDivisionSection from '../sections/divisions/InternationalDivisionSection';
import TradingDivisionSection from '../sections/divisions/TradingDivisionSection';
import CorporateGovernanceSection from '../sections/divisions/CorporateGovernanceSection';
import LuckySection from '../sections/divisions/LuckySection';

export default function Divisions() {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            setTimeout(() => {
                const element = document.getElementById(hash.replace('#', ''));
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 500);
        }
    }, [hash]);

    return (
        <PageWrapper title="Our Divisions" description="Corporate structure and business divisions under Kensie Holdings — Ansar Group of Companies.">
            <HoldingCompanySection />
            <FoodDivisionSection />
            <TechDivisionSection />
            <InternationalDivisionSection />
            <TradingDivisionSection />
            <LuckySection />
            <CorporateGovernanceSection />
        </PageWrapper>
    );
}
