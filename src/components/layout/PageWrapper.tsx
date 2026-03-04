import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

interface PageWrapperProps {
    children: React.ReactNode;
    title: string;
    description?: string;
}

export default function PageWrapper({
    children,
    title,
    description = "Institutional Excellence. Ethical Leadership. Sustainable Growth. Ansar Group of Companies."
}: PageWrapperProps) {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <>
            <Helmet>
                <title>{title} | Ansar Group of Companies</title>
                <meta name="description" content={description} />
            </Helmet>

            <motion.main
                initial="initial"
                animate="enter"
                exit="exit"
                variants={{
                    initial: { opacity: 0, y: 20 },
                    enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] } },
                    exit: { opacity: 0, transition: { duration: 0.3 } }
                }}
                className="min-h-screen bg-[#040814] pt-24 overflow-x-hidden"
            >
                {children}
            </motion.main>
        </>
    );
}
