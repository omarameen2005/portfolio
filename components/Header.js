function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-primary)]/70 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]" data-name="header" data-file="components/Header.js">
            <div className="container-custom h-20 flex items-center justify-between">
                <a href="#" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <div className="px-3 py-1.5 rounded bg-[var(--accent-primary)] flex items-center justify-center text-white font-bold text-sm">Omar Ameen</div>
                </a>
                
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]">
                    <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
                    <a href="#projects" className="hover:text-white transition-colors">Work</a>
                    <a href="#process" className="hover:text-white transition-colors">Process</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </nav>

                <a href="#contact" className="btn-primary text-sm px-4 py-2">Let's Talk</a>
            </div>
        </header>
    );
}