const { motion } = window.Motion;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] text-white">
          <div className="text-center p-8 bg-[var(--bg-card)] rounded-2xl border border-white/10 max-w-md">
            <div className="icon-circle-alert text-4xl text-red-500 mb-4 mx-auto"></div>
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <p className="text-[var(--text-secondary)] mb-6">We're sorry, but something unexpected happened while loading the portfolio.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function WorkflowConnection({ type = "single" }) {
  let bgPath = null;
  let fgPath = null;
  
  const transitionProps = { duration: 1.5, ease: "easeInOut" };
  const viewportProps = { once: false, margin: "-10%" };

  if (type === "single") {
    const d = "M50,0 C50,50 50,50 50,100";
    bgPath = <motion.path d={d} stroke="var(--accent-primary-20)" strokeWidth="3" fill="none" strokeDasharray="6 6" />;
    fgPath = <motion.path d={d} stroke="var(--accent-primary)" strokeWidth="3" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={viewportProps} transition={transitionProps} />;
  } else if (type === "split") {
    const d1 = "M50,0 C50,40 20,60 20,100";
    const d2 = "M50,0 C50,40 80,60 80,100";
    bgPath = (
      <>
        <motion.path d={d1} stroke="var(--accent-primary-20)" strokeWidth="3" fill="none" strokeDasharray="6 6" />
        <motion.path d={d2} stroke="var(--accent-primary-20)" strokeWidth="3" fill="none" strokeDasharray="6 6" />
      </>
    );
    fgPath = (
      <>
        <motion.path d={d1} stroke="var(--accent-primary)" strokeWidth="3" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={viewportProps} transition={transitionProps} />
        <motion.path d={d2} stroke="var(--accent-primary)" strokeWidth="3" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={viewportProps} transition={transitionProps} />
      </>
    );
  } else if (type === "wiggle") {
    const d = "M50,0 Q20,25 50,50 T50,100";
    bgPath = <motion.path d={d} stroke="var(--accent-primary-20)" strokeWidth="3" fill="none" strokeDasharray="6 6" />;
    fgPath = <motion.path d={d} stroke="var(--accent-primary)" strokeWidth="3" fill="none" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={viewportProps} transition={transitionProps} />;
  }

  return (
    <div className="flex justify-center my-2 relative h-24 sm:h-32 w-full">
      <motion.svg 
        className="absolute h-full w-48 overflow-visible"
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        {bgPath}
        {fgPath}
        
        {/* Top connection dot */}
        <motion.circle
          cx="50"
          cy="0"
          r="5"
          fill="var(--bg-primary)"
          stroke="var(--accent-primary)"
          strokeWidth="2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={viewportProps}
          transition={{ delay: 0.2, type: "spring" }}
        />
        
        {/* Bottom connection dots depending on split */}
        {type === "split" ? (
          <>
            <motion.circle cx="20" cy="100" r="5" fill="var(--accent-primary)" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={viewportProps} transition={{ delay: 1.2, type: "spring" }} />
            <motion.circle cx="80" cy="100" r="5" fill="var(--accent-primary)" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={viewportProps} transition={{ delay: 1.2, type: "spring" }} />
          </>
        ) : (
          <motion.circle cx="50" cy="100" r="5" fill="var(--accent-primary)" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={viewportProps} transition={{ delay: 1.2, type: "spring" }} />
        )}
      </motion.svg>
    </div>
  );
}

function WorkflowNode({ children, className = "" }) {
  return (
    <motion.div 
      className={`relative mx-auto w-full max-w-6xl bg-[var(--bg-card)] backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all duration-500 hover:border-[var(--accent-primary-50)] hover:shadow-[0_0_40px_var(--accent-glow)] z-10 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Node Header/Menu dot simulation */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 flex gap-2 z-20">
        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-[var(--accent-primary-20)] border border-[var(--accent-primary-50)] animate-pulse"></div>
      </div>
      
      {/* Subtle node background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary-5)] to-transparent pointer-events-none"></div>

      <div className="relative pt-6 md:pt-4 z-10">
        {children}
      </div>
    </motion.div>
  );
}

function App() {
  try {
    return (
      <div className="min-h-screen flex flex-col relative overflow-x-hidden" data-name="app" data-file="app.js">
        <Header />
        <main className="flex-grow pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-[1400px] mx-auto flex flex-col items-center">
                <WorkflowNode className="mt-4">
                    <Hero />
                </WorkflowNode>
                
                <WorkflowConnection type="single" />
                
                <WorkflowNode>
                    <Expertise />
                </WorkflowNode>
                
                <WorkflowConnection type="split" />
                
                <WorkflowNode>
                    <Projects />
                </WorkflowNode>
                
                <WorkflowConnection type="wiggle" />
                
                <WorkflowNode>
                    <Process />
                </WorkflowNode>
                
                <WorkflowConnection type="single" />
                
                <WorkflowNode>
                    <CTA />
                </WorkflowNode>
            </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);