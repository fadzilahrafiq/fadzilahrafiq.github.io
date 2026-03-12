import { motion } from 'framer-motion';

export function StatusCard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center h-full p-6 sm:p-8 rounded-3xl glass backdrop-blur-xl shadow-lg relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:bg-primary-500/20"></div>

            <div className="flex items-start justify-between z-10">
                <div className="flex items-center gap-3 bg-white/50 dark:bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Available for Freelance</span>
                </div>
            </div>

            <div className="mt-8 z-10">
                <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 mb-1">Current Status</h3>
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-tight">
                    Assistant Manager exploring SaaS opportunities.
                </p>
            </div>
        </motion.div>
    );
}
