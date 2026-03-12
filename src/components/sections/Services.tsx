import { motion, type Variants } from 'framer-motion';
import { Database, ShieldCheck, Smartphone, Target, Blocks } from 'lucide-react';

const services = [
    {
        title: "Tailored Digital Solutions",
        icon: <Database className="h-8 w-8 mb-4 text-primary-600 dark:text-primary-400" />,
        description: "Customized software solutions from the ground up tailored for tackling any business needs and challenges.",
        className: "md:col-span-3 md:row-span-2" // Large card
    },
    {
        title: "Mobile App Modernization",
        icon: <Smartphone className="h-8 w-8 mb-4 text-primary-600 dark:text-primary-400" />,
        description: "Transforming legacy mobile applications into modern, high-performance applications.",
        className: "md:col-span-2 md:row-span-2" // Tall card
    },
    {
        title: "Compliance-Ready",
        icon: <ShieldCheck className="h-8 w-8 mb-4 text-emerald-600 dark:text-emerald-400" />,
        description: "Specialized software for regulated markets (FinTech, Islamic Finance, SME).",
        className: "md:col-span-2 md:row-span-1 bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800/30" // Highlighted small card
    },
    {
        title: "All-in-One Solutions",
        icon: <Blocks className="h-8 w-8 mb-4 text-primary-600 dark:text-primary-400" />,
        description: "We provide end-to-end software development services to help businesses achieve their goals. From consulting, designing, development, to deployment and maintenance.",
        className: "md:col-span-3 md:row-span-1" // Wide card
    }
];

export function Services() {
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
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <section id="services" className="py-24 px-4 sm:px-8">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-16 md:mb-20 max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100/50 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-sm font-semibold mb-4 border border-primary-200/50 dark:border-primary-800/50">
                            <Target size={16} />
                            Core Competencies
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl mb-4 text-foreground leading-[1.1]">
                            The "Expert" Suite
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                            Specialized freelance services bridging technology and strict business compliance requirements.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-5 gap-4 auto-rows-[minmax(100px,auto)]"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{ scale: 1.02 }}
                            className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-lg dark:bg-slate-900/40 glass flex flex-col justify-start ${service.className || ''}`}
                        >
                            <div>
                                {service.icon}
                                <h3 className="text-2xl font-bold mb-3 tracking-tight text-foreground group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                                    {service.title}
                                </h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                                {service.description}
                            </p>

                            {/* Decorative gradient orb on hover */}
                            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-500/10 blur-3xl transition-opacity opacity-0 group-hover:opacity-100 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
