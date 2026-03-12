import { ThemeToggle } from '../ui/ThemeToggle';

export function Header() {
    return (
        <header className="fixed top-6 left-0 right-0 z-50 w-full px-4 flex justify-center">
            <div className="container max-w-5xl mx-auto flex h-14 items-center justify-between px-6 rounded-full glass border border-glass-border shadow-sm">
                <div className="flex gap-2 items-center">
                    <span className="font-bold text-xl tracking-tighter text-foreground">
                        &gt;_ F<span className="text-primary-700 dark:text-primary-500">R</span>.
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
                    <a href="#about" className="hover:text-primary-600 transition-colors">About</a>
                    <a href="#experience" className="hover:text-primary-600 transition-colors">Experience</a>
                    <a href="#services" className="hover:text-primary-600 transition-colors">Services</a>
                    <a href="#contact" className="hover:text-primary-600 transition-colors">Contact</a>
                </nav>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <a
                        href="#contact"
                        className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-primary-900 px-5 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-primary-800"
                    >
                        Hire Me
                    </a>
                </div>
            </div>
        </header>
    );
}
