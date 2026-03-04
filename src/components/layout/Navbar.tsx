import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Divisions', href: '/divisions' },
    { name: 'Leadership', href: '/leadership' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-[#151221]/95 backdrop-blur-lg border-white/10 py-3 shadow-lg'
                : 'bg-transparent border-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="flex flex-col">
                            <span className="font-heading font-semibold text-lg leading-tight tracking-wide text-white">Bussiness-Portfolio</span>
                            {/* <span className="text-[10px] tracking-[0.2em] text-ansar-gold-light/70 uppercase">Portfolio</span> */}
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`text-sm tracking-wide font-medium transition-colors relative group py-2 ${location.pathname === item.href ? 'text-white' : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {item.name}
                                {location.pathname === item.href && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 w-full h-[2px] bg-ansar-purple-light"
                                    />
                                )}
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/0 group-hover:bg-white/20 transition-colors" />
                            </Link>
                        ))}
                        <a href="mailto:executive@ansargroup.com" className="btn-primary py-2 px-5 text-sm ml-4 border border-ansar-purple-light/20">
                            Executive Contact
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#151221] border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center justify-between block px-3 py-4 rounded-lg text-base font-medium transition-colors ${location.pathname === item.href
                                        ? 'bg-ansar-purple/20 text-white'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    {item.name}
                                    <ChevronRight size={16} className={location.pathname === item.href ? 'text-ansar-purple-light' : 'opacity-0'} />
                                </Link>
                            ))}
                            <div className="pt-4 px-3">
                                <a href="mailto:ansar@zoraglobalai.com" className="btn-primary w-full flex justify-center py-3 border border-ansar-purple-light/20">
                                    Executive Contact
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
