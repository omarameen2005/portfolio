function Projects() {
    const projects = [
        {
            title: "Email Triage & Auto-Reply Agent",
            desc: "An AI-powered n8n workflow that automatically classifies incoming emails and drafts context-aware replies, reducing manual inbox triage time.",
            icon: "icon-mail",
            tags: ["n8n", "AI Agent", "Gmail API"]
        },
        {
            title: "Lead Enrichment & CRM Pipeline",
            desc: "Automated pipeline that enriches inbound leads with firmographic/contact data via Hunter.io and syncs clean records into a CRM, refined to near-perfect quality score.",
            icon: "icon-users",
            tags: ["Data Enrichment", "Hunter.io", "CRM"]
        },
        {
            title: "Document Intelligence Pipeline",
            desc: "Extracts, processes, and structures information from unstructured documents using AI, turning manual document review into a fully automated pipeline.",
            icon: "icon-file-text",
            tags: ["Document AI", "OCR", "LLM"]
        },
        {
            title: "Social Media Content Pipeline",
            desc: "End-to-end workflow that researches topics via Serper web search, generates AI-written social content, and automates scheduling.",
            icon: "icon-share-2",
            tags: ["Serper", "Content AI", "Scheduling"]
        },
        {
            title: "RAG-Powered Support Chatbot",
            desc: "Retrieval-augmented generation chatbot (ChromaDB + Gemini) that answers customer questions grounded precisely in a company's own knowledge base.",
            icon: "icon-message-square",
            tags: ["RAG", "ChromaDB", "Gemini API"]
        }
    ];

    return (
        <section id="projects" className="py-12 lg:py-16" data-name="projects" data-file="components/Projects.js">
            <div className="container-custom">
                <div className="max-w-3xl mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Work</h2>
                    <p className="text-[var(--text-secondary)] text-lg">Real, working systems built for production environments. Engineered for reliability.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, idx) => (
                        <div key={idx} className="card flex flex-col h-full group">
                            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <div className={`${project.icon} text-xl text-[var(--accent-primary)]`}></div>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                            <p className="text-[var(--text-secondary)] mb-6 flex-grow">{project.desc}</p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag, tIdx) => (
                                    <span key={tIdx} className="text-xs px-2 py-1 rounded bg-white/5 text-[var(--text-secondary)] border border-white/5">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}