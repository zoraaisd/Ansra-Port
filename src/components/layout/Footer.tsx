import { Link } from "react-router-dom";
import { Linkedin, Mail, MapPin, Download } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="bg-ansar-purple-midnight text-ansar-text-soft pt-16 pb-8 border-t border-white/10">

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* ── Brand / Founder ── */}
                <div>
                    <h3 className="font-heading text-2xl font-bold text-white">
                        Dr. Advocate S. Ansar Ali
                    </h3>
                    <p className="text-ansar-gold text-xs tracking-[0.3em] mt-2 uppercase">
                        Chairman &amp; Founder
                    </p>
                    <p className="mt-4 text-sm leading-relaxed">
                        Institutional Excellence. Ethical Leadership. Sustainable Growth.
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-4 mt-6">
                        <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 hover:bg-ansar-purple-light transition">
                            <Linkedin size={16} />
                        </a>
                        <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 hover:bg-ansar-purple-light transition">
                            <FaXTwitter size={14} />
                        </a>
                        <a href="mailto:ansar@zoraglobalai.com" className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 hover:bg-ansar-purple-light transition">
                            <Mail size={16} />
                        </a>
                    </div>

                    {/*
            ── Download Business Card ──
            Place your file at: public/business-card.pdf
            The `download` attribute triggers the browser save dialog.
          */}
                    <a
                        href="/Ansar-BusinessCard.pdf"
                        download="Ansar-BusinessCard.pdf"
                        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                       border border-ansar-gold/50 text-ansar-gold text-sm font-semibold
                       hover:bg-ansar-gold hover:text-ansar-purple-midnight
                       transition-all duration-300 group w-fit"
                    >
                        <Download size={15} className="group-hover:animate-bounce" />
                        Download Business Card
                    </a>
                </div>

                {/*
          ── Enterprises + Quick Links ──
          Mobile  → side-by-side in a 2-col sub-grid  (grid-cols-2)
          md+     → each becomes its own column        (md:contents dissolves the wrapper)
        */}
                <div className="grid grid-cols-2 gap-6 md:contents">

                    {/* Enterprises */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Enterprises</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/divisions#food" className="hover:text-ansar-purple-light transition-colors">
                                    Kensei Food &amp; Beverages
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions#tech" className="hover:text-ansar-purple-light transition-colors">
                                    Zora Global AI Technologies
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions#international" className="hover:text-ansar-purple-light transition-colors">
                                    Optimus Global Manpower
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions#trading" className="hover:text-ansar-purple-light transition-colors">
                                    A.S. Traders
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions#lucky" className="hover:text-ansar-purple-light transition-colors">
                                    Lucky International Trade Services
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/about" className="hover:text-ansar-gold transition-colors">
                                    About the Group
                                </Link>
                            </li>
                            <li>
                                <Link to="/divisions" className="hover:text-ansar-gold transition-colors">
                                    Our Divisions
                                </Link>
                            </li>
                            <li>
                                <Link to="/leadership" className="hover:text-ansar-gold transition-colors">
                                    Leadership
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-ansar-gold transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* ── Corporate Office + Map ── */}
                <div>
                    <h4 className="font-semibold text-white mb-4">Corporate Office</h4>

                    <div className="flex gap-2 text-sm">
                        <MapPin size={16} className="mt-1 shrink-0 text-ansar-gold" />
                        <p>
                            Ground Floor, No:12 Rajiv Gandhi Salai,
                            Srinivasa Nagar, Kandhanchavadi,
                            Perungudi, Chennai – 600096
                        </p>
                    </div>

                    {/* Map */}
                    <div className="mt-5 rounded-lg overflow-hidden border border-white/10">
                        <iframe
                            src="https://www.google.com/maps?q=Zora+Global+Ai+Technologies+Private+Limited,Perungudi,Chennai&output=embed"
                            className="w-full h-32 border-0"
                            loading="lazy"
                        />
                    </div>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-gray-400">
                © 2026 Ansar Group of Companies. All rights reserved.
            </div>

        </footer>
    );
}