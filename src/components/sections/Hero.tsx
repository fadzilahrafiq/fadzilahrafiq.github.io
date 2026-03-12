import { motion, type Variants } from 'framer-motion';
import { ArrowRight, MapPin, Smartphone, ShieldCheck, Database } from 'lucide-react';
import { StatusCard } from '../ui/StatusCard';
import profileImg from '../../assets/profile.jpg';

export function Hero() {
    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <section id="about" className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-8">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-auto"
                >
                    {/* Left Massive Card: Spans 6 cols */}
                    <motion.div variants={item} whileHover={{ scale: 1.01, transition: { duration: .5 } }} whileTap={{ scale: 0.98 }} className="lg:col-span-6 lg:row-span-2 rounded-[32px] bg-[var(--card-bg)] p-8 sm:p-10 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-lg transition-shadow">
                        <div className="absolute -left-20 -top-20 w-64 h-64 bg-primary-100 dark:bg-primary-900/10 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>

                        <div>
                            <span className="inline-flex w-fit items-center rounded-full bg-background px-3 py-1.5 text-xs font-semibold tracking-tight text-primary-900 dark:text-primary-400 mb-6">
                                {'</>'} Senior Full-Stack Developer
                            </span>

                            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tighter text-foreground mb-6 leading-[1.05]">
                                Bridging business needs with <span className="text-primary-700 dark:text-primary-500">scalable digital solutions.</span>
                            </h1>

                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-8 leading-relaxed tracking-tight">
                                Hi, I'm <strong className="text-foreground">Fadzilah Rafiq</strong>. I architect and build enterprise-grade software, combining my "Big 4" consulting background with global tech vendor experience.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mt-8 z-10">
                            <div className="bg-background rounded-2xl p-5 flex-1 hover:shadow-md transition-shadow">
                                <div className="p-2.5 bg-primary-50 dark:bg-primary-900/20 rounded-xl w-fit text-primary-800 dark:text-primary-400 mb-4">
                                    <Smartphone size={20} />
                                </div>
                                <h3 className="font-bold text-foreground text-sm mb-1 tracking-tight">Mobile App Recovery</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">React Native migrations & tuning.</p>
                            </div>
                            <div className="bg-background rounded-2xl p-5 flex-1 hover:shadow-md transition-shadow">
                                <div className="p-2.5 bg-primary-50 dark:bg-primary-900/20 rounded-xl w-fit text-primary-800 dark:text-primary-400 mb-4">
                                    <ShieldCheck size={20} />
                                </div>
                                <h3 className="font-bold text-foreground text-sm mb-1 tracking-tight">Compliance-Ready Dev</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Gov-Tech, FinTech & Islamic Finance.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Center Portrait: Spans 3 cols */}
                    <motion.div variants={item} whileHover={{ scale: 1.01, transition: { duration: .5 } }} whileTap={{ scale: 0.98 }} className="lg:col-span-3 lg:row-span-2 rounded-[32px] bg-slate-100 dark:bg-slate-900 relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow min-h-[400px] group/portrait">
                        <img
                            src={profileImg}
                            alt="Fadzilah Rafiq"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/portrait:scale-105"
                        />
                        {/* Solid Green Window Tint Overlay */}
                        <div className="absolute inset-0 bg-[#064e3b]/40 transition-colors duration-500 group-hover/portrait:bg-[#064e3b]/30 z-10"></div>
                        {/* Dark Gradient at bottom for text visibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/20 to-transparent z-10"></div>
                        <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 shadow-xl z-11">
                            <MapPin size={16} className="text-primary-700 dark:text-primary-500" /> Malaysia
                        </div>
                    </motion.div>

                    {/* Right Column Stack: Spans 3 cols */}
                    <motion.div variants={item} whileHover={{ scale: 1.01, transition: { duration: .5 } }} whileTap={{ scale: 0.98 }} className="lg:col-span-3 lg:row-span-1 border-none rounded-[32px] bg-[var(--card-bg)] shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-center">
                        {/* We use the custom StatusCard but wrap it or customize it to fit the new aesthetic */}
                        <StatusCard />
                    </motion.div>

                    <motion.div variants={item} whileHover={{ scale: 1.01, transition: { duration: .5 } }} whileTap={{ scale: 0.98 }} className="lg:col-span-3 lg:row-span-1 rounded-[32px] bg-[var(--card-bg)] p-6 sm:p-8 flex flex-col justify-center shadow-sm hover:shadow-lg group transition-all">
                        <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit text-slate-700 dark:text-slate-400 mb-6 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                            <Database size={24} />
                        </div>
                        <h3 className="font-extrabold text-foreground text-lg mb-2 tracking-tight">MVP Development</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Scalable SaaS builds from the ground up tailored for growth and performance.</p>
                    </motion.div>

                    {/* Bottom CTA Card: Spans 12 cols */}
                    <motion.div variants={item} whileHover={{ scale: 1.01, transition: { duration: .5 } }} whileTap={{ scale: 0.99 }} className="lg:col-span-12 rounded-[32px] bg-[#064e3b] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-primary-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="z-10 text-center md:text-left mb-6 md:mb-0">
                            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-white mb-2">Ready to scale your idea?</h2>
                            <p className="text-primary-100 text-lg font-medium">Let's discuss architecture and execution.</p>
                        </div>

                        <a href="#contact" className="z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-primary-900 hover:scale-110 active:scale-95">
                            <ArrowRight size={24} />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
