import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import SectionHeader from '../components/ui/SectionHeader';

const contactInfo = [
    {
        icon: <Mail size={22} />,
        label: "Email",
        value: "ansar@zoraglobalai.com",
        href: "mailto:ansar@zoraglobalai.com",
        color: "text-ansar-purple-light",
        bg: "bg-ansar-purple/10",
    },
    {
        icon: <Phone size={22} />,
        label: "Phone",
        value: "+91 8 124 123 000",
        href: "tel:+918124123000",
        color: "text-ansar-gold",
        bg: "bg-ansar-gold/10",
    },
    {
        icon: <MapPin size={22} />,
        label: "Headquarters",
        value: "Chennai, Tamil Nadu, India",
        href: "#",
        color: "text-ansar-purple-light",
        bg: "bg-ansar-purple/10",
    },
    {
        icon: <Clock size={22} />,
        label: "Business Hours",
        value: "Mon – Sat, 9:00 AM – 6:00 PM IST",
        href: "#",
        color: "text-ansar-gold",
        bg: "bg-ansar-gold/10",
    },
    {
        icon: <Globe size={22} />,
        label: "Operations",
        value: "India · Malaysia · International",
        href: "#",
        color: "text-ansar-purple-light",
        bg: "bg-ansar-purple/10",
    },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const FORMSPREE_URL = 'https://formspree.io/f/xwvrevdl';

            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(form)
            });

            if (response.ok) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <PageWrapper
            title="Contact Us"
            description="Get in touch with the Ansar Group of Companies for business inquiries, partnerships, and executive correspondence."
        >
            {/* Hero Banner */}
            <section className="pt-32 pb-16 relative bg-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-ansar-purple/5 rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ansar-gold/5 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <SectionHeader
                        subtitle="Get In Touch"
                        title="Executive Correspondence"
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

                        {/* Left: Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="lg:col-span-5 flex flex-col gap-5"
                        >
                            <p className="text-ansar-text-dark/70 leading-relaxed text-lg font-light mb-4">
                                Whether you are an investor, strategic partner, or institutional body seeking correspondence with the Ansar Group — we welcome your inquiry through the appropriate channels below.
                            </p>

                            <div className="flex flex-col gap-4">
                                {contactInfo.map((info, i) => (
                                    <motion.a
                                        key={i}
                                        href={info.href}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-ansar-purple/20 transition-all group"
                                    >
                                        <div className={`w-12 h-12 rounded-xl ${info.bg} ${info.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                            {info.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-0.5">{info.label}</p>
                                            <p className="text-ansar-text-dark font-medium">{info.value}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right: Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="lg:col-span-7"
                        >
                            <div className="bg-white border border-gray-100 shadow-xl rounded-3xl p-5 sm:p-10">
                                {status === 'success' ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-16 text-center"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-ansar-purple/10 flex items-center justify-center mb-6">
                                            <Send size={36} className="text-ansar-purple-light" />
                                        </div>
                                        <h3 className="text-2xl font-heading font-bold text-ansar-text-dark mb-3">Message Received</h3>
                                        <p className="text-ansar-text-dark/60 max-w-sm">
                                            Thank you for reaching out. A member of our executive office will respond within 2 business days.
                                        </p>
                                        <button
                                            onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
                                            className="mt-8 text-ansar-purple-light text-sm font-semibold hover:underline"
                                        >
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <h3 className="text-xl font-heading font-bold text-ansar-text-dark mb-2">Send a Message</h3>
                                        <p className="text-sm text-ansar-text-dark/50 mb-6">All fields marked with * are required.</p>

                                        {status === 'error' && (
                                            <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm border border-red-100 mb-6">
                                                Oops! There was a problem submitting your form. Please try again or use the email address listed above.
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-semibold text-ansar-text-dark mb-2">Full Name *</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    placeholder="Your full name"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-ansar-purple/30 focus:border-ansar-purple/50 text-ansar-text-dark placeholder-gray-400 text-sm transition-all bg-gray-50/50"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-ansar-text-dark mb-2">Email Address *</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    placeholder="your@email.com"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-ansar-purple/30 focus:border-ansar-purple/50 text-ansar-text-dark placeholder-gray-400 text-sm transition-all bg-gray-50/50"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-ansar-text-dark mb-2">Nature of Inquiry *</label>
                                            <select
                                                name="subject"
                                                required
                                                value={form.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-ansar-purple/30 focus:border-ansar-purple/50 text-ansar-text-dark text-sm transition-all bg-gray-50/50 appearance-none"
                                            >
                                                <option value="">Select a subject</option>
                                                <option value="investment">Investment &amp; Partnership</option>
                                                <option value="franchise">Franchise Inquiry</option>
                                                <option value="manpower">Manpower &amp; Recruitment</option>
                                                <option value="media">Media &amp; Press</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-ansar-text-dark mb-2">Message *</label>
                                            <textarea
                                                name="message"
                                                required
                                                rows={6}
                                                value={form.message}
                                                onChange={handleChange}
                                                placeholder="Describe your inquiry in detail..."
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-ansar-purple/30 focus:border-ansar-purple/50 text-ansar-text-dark placeholder-gray-400 text-sm transition-all bg-gray-50/50 resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'loading'}
                                            className="w-full flex items-center justify-center gap-3 btn-primary py-4 rounded-xl text-sm font-semibold tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            <Send size={16} />
                                            {status === 'loading' ? 'Sending...' : 'Submit Inquiry'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}
