import { motion } from 'motion/react';
import { Shield, Zap, FileSearch, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Landing = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight">LexGuard</span>
        </div>
        <div className="flex items-center gap-6">
          <Button variant="ghost" onClick={() => window.location.href = '/auth'}>Sign In</Button>
          <Button onClick={() => window.location.href = '/dashboard'}>Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-serif font-bold leading-tight tracking-tight text-slate-900">
              Your AI Legal <span className="text-indigo-600">Co-Counsel</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Upload any contract. Get a risk score, redlined clauses, and safer alternatives — in under 60 seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <Button size="lg" className="px-8" onClick={() => window.location.href = '/dashboard'}>
              Analyze a Contract <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="px-8" onClick={() => window.location.href = '/auth'}>
              Sign In
            </Button>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          {[
            {
              icon: <Zap className="w-6 h-6 text-indigo-600" />,
              title: "Risk Dashboard",
              description: "Instant visual breakdown of liability, indemnification, and termination risks."
            },
            {
              icon: <FileSearch className="w-6 h-6 text-indigo-600" />,
              title: "Split-View Analyzer",
              description: "Review AI suggestions side-by-side with your original document text."
            },
            {
              icon: <Shield className="w-6 h-6 text-indigo-600" />,
              title: "Role Playbook",
              description: "Analysis tailored to your specific role, whether you're the Customer or Vendor."
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + (i * 0.1) }}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};
