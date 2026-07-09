function Process() {
    const steps = [
        {
            num: "01",
            title: "Iterative Architecture",
            desc: "I design workflows step-by-step, ensuring the logic is solid before complicating it with AI agents or heavy integrations."
        },
        {
            num: "02",
            title: "Rigorous Testing",
            desc: "Every branch and condition is tested during development. I account for edge cases and unexpected API responses."
        },
        {
            num: "03",
            title: "Error Handling by Default",
            desc: "Production flows break without fail-safes. I build robust error triggers, fallback logic, and alerting systems into every project."
        }
    ];

    return (
        <section id="process" className="py-12 lg:py-16" data-name="process" data-file="components/Process.js">
            <div className="container-custom">
                <div className="max-w-3xl mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">How I Work</h2>
                    <p className="text-[var(--text-secondary)] text-lg">The difference between a demo and a deployment is reliability. Here is how I ensure it.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative z-10">
                            <div className="w-12 h-12 rounded-full bg-[var(--bg-card)] border-2 border-[var(--accent-primary)] flex items-center justify-center text-[var(--accent-primary)] font-bold mb-6 mx-auto md:mx-0 shadow-[0_0_15px_var(--accent-glow)]">
                                {step.num}
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-center md:text-left text-white">{step.title}</h3>
                            <p className="text-[var(--text-secondary)] text-center md:text-left leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}