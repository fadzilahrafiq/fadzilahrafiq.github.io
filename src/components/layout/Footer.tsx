export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="md:py-12 px-4 sm:px-8 bg-background">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
                <div className="flex flex-col items-center md:items-center gap-1">
                    <span className="font-bold text-lg tracking-tight text-primary-900 dark:text-primary-500">
                        Fadzilah Rafiq
                    </span>
                    <p className="text-sm text-muted-foreground text-slate-500 dark:text-slate-400">
                        © {currentYear} All rights reserved.
                    </p>
                </div>


            </div>
        </footer>
    );
}
