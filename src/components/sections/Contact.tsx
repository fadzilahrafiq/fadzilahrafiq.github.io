import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send, Loader2, AlertCircle } from 'lucide-react';

export function Contact() {
    const [copied, setCopied] = useState(false);
    const email = "fadzilahrafiq@gmail.com";

    // Web3Forms State
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    access_key: 'e45e49c7-8a01-48fe-a75a-51fa4548ada5',
                    ...formData
                })
            });

            const data = await response.json();

            if (data.success) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
                setTimeout(() => setSubmitStatus('idle'), 5000); // Clear success message after 5s
            } else {
                console.error("Web3Forms Error:", data);
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error("Submission failed:", error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 md:py-32 px-4 sm:px-8">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col justify-center"
                    >
                        <p className="text-primary-900 dark:text-primary-500 font-bold tracking-[0.2em] text-xs uppercase mb-4 flex items-center justify-left gap-4">
                            <span className="w-8 h-px bg-primary-900/30 dark:bg-primary-500/50"></span>
                            Let's Connect
                            <span className="w-8 h-px bg-primary-900/30 dark:bg-primary-500/50"></span>
                        </p>
                        <h2 className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tighter text-foreground mb-6 leading-[1.05]">
                            Build something <span className="text-primary-700 dark:text-primary-500">extraordinary.</span>
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-md leading-relaxed tracking-tight">
                            Whether it's a legacy system modernization or a greenfield enterprise application, I'm ready to bring "Big 4" standards to your project.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-5">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-tight mb-1">Email Me</p>
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-bold tracking-tight text-foreground">{email}</span>
                                        <button
                                            onClick={handleCopyEmail}
                                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors text-slate-500 hover:text-primary-700 dark:text-slate-400 dark:hover:text-primary-400"
                                            aria-label="Copy email address"
                                        >
                                            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center gap-4 pt-4">
                                <a
                                    href="https://linkedin.com/in/fadzilahrafiq"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 hover:bg-primary-700 hover:text-white dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-primary-600 dark:hover:text-white transition-all hover:scale-105 active:scale-95"
                                >
                                    <Linkedin className="h-5 w-5" />
                                    <span className="sr-only">LinkedIn Profile</span>
                                </a>
                                <a
                                    href="https://github.com/fadzilahrafiq"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-100 dark:hover:text-slate-900 transition-all hover:scale-105 active:scale-95"
                                >
                                    <Github className="h-5 w-5" />
                                    <span className="sr-only">GitHub Profile</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="rounded-[32px] bg-[var(--card-bg)] p-8 sm:p-12 shadow-sm relative overflow-hidden"
                    >
                        {/* Success Overlay */}
                        <AnimatePresence>
                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="absolute inset-0 z-20 bg-[var(--card-bg)]/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center"
                                >
                                    <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-6">
                                        <Check className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-2xl font-extrabold tracking-tighter text-foreground mb-2">Message Sent!</h3>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                            {submitStatus === 'error' && (
                                <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl flex items-center gap-3 text-sm font-medium">
                                    <AlertCircle className="h-5 w-5 shrink-0" />
                                    Something went wrong. Please try again or email me directly.
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold tracking-tight text-slate-700 dark:text-slate-300 ml-1">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="flex h-14 w-full rounded-2xl bg-background px-4 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold tracking-tight text-slate-700 dark:text-slate-300 ml-1">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="flex h-14 w-full rounded-2xl bg-background px-4 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-bold tracking-tight text-slate-700 dark:text-slate-300 ml-1">Subject</label>
                                <input
                                    id="subject"
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Project Inquiry"
                                    className="flex h-14 w-full rounded-2xl bg-background px-4 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                    disabled={isSubmitting}
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-bold tracking-tight text-slate-700 dark:text-slate-300 ml-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your project needs..."
                                    className="flex w-full rounded-2xl bg-background px-4 py-4 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                                    disabled={isSubmitting}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex w-full h-14 items-center justify-center rounded-full bg-primary-900 px-8 text-sm font-bold tracking-tight text-white shadow-lg hover:bg-primary-800 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary-900 focus:ring-offset-2 transition-all dark:bg-primary-600 dark:hover:bg-primary-500 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        Sending...
                                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
