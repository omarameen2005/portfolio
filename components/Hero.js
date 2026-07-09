function Hero() {
    return (
        <section className="relative py-12 lg:py-20" data-name="hero" data-file="components/Hero.js">
            <div className="container-custom relative z-10 text-center max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-[var(--text-secondary)] mb-8">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse"></span>
                    Available for freelance projects
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                    <span className="text-[var(--accent-primary)]">Omar Ameen</span> <br></br>
                    I build <span className="text-[var(--accent-primary)]">production-ready</span> AI automations & agents.
                </h1>
                
                <p className="text-lg lg:text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
                    I'm Omar, an n8n expert and AI workflow automation specialist. I architect reliable, error-proof systems that solve real business problems—moving beyond fragile demos to robust infrastructure.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#projects" className="btn-primary w-full sm:w-auto">
                        View My Work
                        <div className="icon-arrow-right ml-2 text-lg"></div>
                    </a>
                </div>
            </div>
        </section>
    );
}