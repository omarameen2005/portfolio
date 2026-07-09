function Expertise() {
    const skills = [
        "n8n", "AI Agents", "AI Workflow Automation", "LLM API", 
        "RAG", "API Integrations", "Prompt Engineering", "Python/JS"
    ];

    const expertiseAreas = [
        {
            icon: "icon-workflow",
            title: "n8n Workflow Automation",
            desc: "Advanced node logic, Code nodes, branching/error-handling patterns, and secure credential management."
        },
        {
            icon: "icon-bot",
            title: "AI Agent Design inside n8n",
            desc: "Multi-step agentic workflows, LLM orchestration, and complex tool-calling logic."
        },
        {
            icon: "icon-cpu",
            title: "AI / LLM Integration",
            desc: "Seamless Google Gemini API integration and RAG pipelines (ChromaDB + Gemini) for context-aware outputs."
        },
        {
            icon: "icon-network",
            title: "API Integrations",
            desc: "Connecting Google Workspace (OAuth), Hunter.io, Serper, Telegram webhooks, and custom endpoints."
        }
    ];

    return (
        <section id="expertise" className="py-12 lg:py-16" data-name="expertise" data-file="components/Expertise.js">
            <div className="container-custom">
                <div className="max-w-3xl mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Core Expertise</h2>
                    <p className="text-[var(--text-secondary)] text-lg">I don't just drag and drop nodes. I build scalable automation infrastructure with clean logic and proper error handling.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {expertiseAreas.map((item, idx) => (
                        <div key={idx} className="card flex gap-5 group">
                            <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[var(--accent-primary-10)] group-hover:border-[var(--accent-primary-30)] transition-colors">
                                <div className={`${item.icon} text-2xl text-[var(--accent-primary)]`}></div>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-white">{item.title}</h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-6">Technologies & Skills</h3>
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="badge">{skill}</span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}