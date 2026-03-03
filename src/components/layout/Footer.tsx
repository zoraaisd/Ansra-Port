import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-ansar-purple-midnight border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[200px] bg-ansar-purple-light/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Col */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-3 mb-6 inline-block">
                            <div className="w-10 h-10 rounded-sm bg-ansar-purple-light flex items-center justify-center border border-white/20">
                                <span className="font-heading font-bold text-xl text-white tracking-widest">A</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-semibold text-lg leading-tight tracking-wide text-white">ANSAR GROUP</span>
                                <span className="text-[10px] tracking-[0.2em] text-ansar-gold-light/70 uppercase">of Companies</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 pr-4">
                            Institutional Excellence. Ethical Leadership. Sustainable Growth. Building a legacy of structured governance and multi-sector innovation.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all hover:bg-white/10">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all hover:bg-white/10">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Divisions */}
                    <div>
                        <h4 className="font-heading text-lg font-semibold text-white mb-6 tracking-wide">Enterprises</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/divisions" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Kensei Food & Beverages
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Zora Global AI Technologies
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Optimus Global Manpower
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    A.S. Traders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading text-lg font-semibold text-white mb-6 tracking-wide">Quick Links</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    About the Group
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Our Divisions
                                </Link>
                            </li>
                            <li>
                                <Link to="/leadership" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Leadership &amp; Governance
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-ansar-purple-light transition-colors text-sm flex items-center group">
                                    <ArrowUpRight size={14} className="mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-lg font-semibold text-white mb-6 tracking-wide">Corporate Office</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start text-sm text-gray-400">
                                <MapPin size={18} className="mr-3 text-ansar-purple-light shrink-0 mt-0.5" />
                                <span>Executive Headquarters<br />Ansar Group Corporate Tower<br />Mumbai, India</span>
                            </li>
                            <li className="flex items-center text-sm text-gray-400">
                                <Mail size={18} className="mr-3 text-ansar-purple-light" />
                                <a href="mailto:executive@ansargroup.com" className="hover:text-white transition-colors">executive@ansargroup.com</a>
                            </li>
                            <li className="flex items-center text-sm text-gray-400">
                                <Phone size={18} className="mr-3 text-ansar-purple-light" />
                                <span>+91 (0) 22 4000 0000</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs text-center md:text-left">
                        &copy; {new Date().getFullYear()} Ansar Group of Companies. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Legal Disclaimer</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
