import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

const experiences = [
    {
        role: "Assistant Manager",
        company: "Leading Malaysian Financial Institution",
        period: "CURRENT",
        description: "Legacy React Native modernization. Banking-grade security implementation (JWT). Process flow optimization.",
    },
    {
        role: "Senior Associate (Tech Consulting)",
        company: "EY",
        period: "PREVIOUS",
        description: "Data architecture with Prisma/PostgreSQL and software design patterns for enterprise scalability.",
    },
    {
        role: "Software Engineer",
        company: "Cognizant (Clients: Google, Merck)",
        period: "PREVIOUS",
        description: "Assigned as a code reviewer and security assessor for Google vendor projects.",
    },
    {
        role: "Full-stack Developer",
        company: "Xchanging Malaysia (DXC/YTL)",
        period: "PREVIOUS",
        description: "Lead developer for project foundations and CI/CD workflow standards.",
    },
    {
        role: "Junior Developer",
        company: "Awfatech Global",
        period: "PREVIOUS",
        description: "Built specialized fund-tracking systems for Malaysian government bodies (Pusat Zakat, JAIS, PKNS).",
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-24 px-4 sm:px-8 relative overflow-hidden">
            <div className="container mx-auto max-w-6xl relative">
                <div className="mb-24 text-center">
                    <p className="text-primary-900 dark:text-primary-500 font-bold tracking-[0.2em] text-xs uppercase mb-4 flex items-center justify-center gap-4">
                        <span className="w-8 h-px bg-primary-900/30 dark:bg-primary-500/50"></span>
                        Timeline
                        <span className="w-8 h-px bg-primary-900/30 dark:bg-primary-500/50"></span>
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-extrabold tracking-tighter text-foreground leading-none">
                        Engineering <span className="text-primary-700 dark:text-primary-500">History</span>
                    </h2>
                </div>

                <div className="relative wrap overflow-hidden p-4 h-full">
                    {/* Central Vertical Line */}
                    <div className="absolute border-l border-primary-900/10 dark:border-primary-100/10 h-[calc(100%-4rem)] left-[35px] md:left-1/2 md:-translate-x-px top-8"></div>

                    {experiences.map((exp, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: index * 0.1 }}
                                className={`mb-12 flex flex-col md:flex-row justify-between items-center w-full relative ${isEven ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Center Dot */}
                                <div className="z-20 absolute left-[35px] md:left-1/2 w-4 h-4 rounded-full bg-primary-900 dark:bg-primary-500 shadow-[0_0_0_6px_var(--background)] -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2"></div>

                                <div className="hidden md:block md:w-[45%]"></div>

                                {/* Card container */}
                                <div className={`w-full pl-20 md:pl-0 md:w-[45%] ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                                    <div className="rounded-[32px] bg-[var(--card-bg)] shadow-sm p-8 sm:p-10 hover:shadow-md transition-shadow group">
                                        <div className="flex flex-col mb-4">
                                            <span className="inline-flex items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900/30 px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-primary-900 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50 w-fit mb-5">
                                                {exp.period}
                                            </span>
                                            <h3 className="font-extrabold text-2xl md:text-3xl text-foreground tracking-tighter mb-2 leading-tight">
                                                {exp.role}
                                            </h3>
                                            <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                                <Building2 size={14} className="text-primary-700 dark:text-primary-500" />
                                                {exp.company}
                                            </h4>
                                        </div>

                                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
