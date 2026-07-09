function CTA() {
    return (
        <section id="contact" className="py-12 lg:py-20 relative overflow-hidden" data-name="cta" data-file="components/CTA.js">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--accent-primary-10)] pointer-events-none"></div>
            
            <div className="container-custom relative z-10 text-center">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to automate your operations?</h2>
                <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
                    Let's build reliable, AI-driven workflows that save you time and scale your business without the manual overhead.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 flex-wrap">
                    <a href="https://wa.me/201090126831" target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto text-lg px-8 py-4">
                        WhatsApp
                        <div className="icon-message-circle ml-2"></div>
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61591546660548" target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto text-lg px-8 py-4">
                        Facebook
                        <div className="icon-facebook ml-2"></div>
                    </a>
                    <a href="mailto:omarmeen7@gmail.com" className="btn-secondary w-full sm:w-auto text-lg px-8 py-4">
                        Email Me
                        <div className="icon-mail ml-2"></div>
                    </a>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
                    <div className="flex items-center gap-2">
                        <div className="px-2 py-1 rounded bg-[var(--accent-primary)] flex items-center justify-center text-white font-bold text-xs">Omar Ameen</div>
                    </div>
                    <p>© 2026 Omar Ameen | AI Automation Freelancer. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
}