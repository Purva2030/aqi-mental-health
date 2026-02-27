import { motion } from 'framer-motion';
import Header from './components/Header';
import AQIGauge from './components/AQIGauge';
import CorrelationHeatMap from './components/CorrelationHeatMap';
import InsightCard from './components/InsightCard';
import AQITrendChart from './components/AQITrendChart';
import MentalHealthChart from './components/MentalHealthChart';
import CorrelationChart from './components/CorrelationChart';
import LocationPanel from './components/LocationPanel';
import AlertsPanel from './components/AlertsPanel';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[200px]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="max-w-[1600px] mx-auto px-6 py-8">
          {/* Hero Section - Main Gauges */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* AQI Gauge */}
              <div className="lg:col-span-1">
                <AQIGauge />
              </div>

              {/* Correlation Heat Map */}
              <div className="lg:col-span-1">
                <CorrelationHeatMap />
              </div>

              {/* Mental Health Index */}
              <div className="lg:col-span-1">
                <motion.div
                  className="h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-slate-300">Mental Wellness Index</h3>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full">Good</span>
                  </div>
                  <div className="flex items-center justify-center py-8">
                    <div className="relative">
                      <svg className="w-48 h-48 transform -rotate-90">
                        <circle
                          cx="96"
                          cy="96"
                          r="88"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-slate-700/50"
                        />
                        <motion.circle
                          cx="96"
                          cy="96"
                          r="88"
                          stroke="url(#mentalGradient)"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={553}
                          initial={{ strokeDashoffset: 553 }}
                          animate={{ strokeDashoffset: 553 * 0.22 }}
                          transition={{ duration: 2, ease: "easeOut" }}
                        />
                        <defs>
                          <linearGradient id="mentalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#34d399" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span
                          className="text-5xl font-bold text-emerald-400"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >78</motion.span>
                        <span className="text-sm text-slate-400 mt-1">out of 100</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="text-center">
                      <div className="text-2xl font-semibold text-white">6.2</div>
                      <div className="text-xs text-slate-400">Avg Sleep</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-semibold text-white">42</div>
                      <div className="text-xs text-slate-400">Stress Lvl</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-semibold text-white">85%</div>
                      <div className="text-xs text-slate-400">Mood Score</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* Insight Cards */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <InsightCard
                title="Air Quality Impact"
                value="+23%"
                subtitle="Anxiety risk increase"
                trend="up"
                color="red"
                icon="alert"
              />
              <InsightCard
                title="Sleep Quality"
                value="-18%"
                subtitle="On high AQI days"
                trend="down"
                color="purple"
                icon="moon"
              />
              <InsightCard
                title="Cognitive Performance"
                value="-12%"
                subtitle="Focus reduction"
                trend="down"
                color="amber"
                icon="brain"
              />
              <InsightCard
                title="Recovery Time"
                value="2.3x"
                subtitle="Faster with clean air"
                trend="up"
                color="emerald"
                icon="heart"
              />
            </div>
          </motion.section>

          {/* Charts Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AQITrendChart />
              <MentalHealthChart />
            </div>
          </motion.section>

          {/* Correlation & Location */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <CorrelationChart />
              </div>
              <div className="space-y-6">
                <LocationPanel />
                <AlertsPanel />
              </div>
            </div>
          </motion.section>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-slate-800/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AQ</span>
                </div>
                <span className="text-slate-400 text-sm">AQI × Mental Health Intelligence Platform</span>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <span>Data updated: Real-time</span>
                <span>•</span>
                <span>EPA AQI Standard</span>
                <span>•</span>
                <span>WHO Guidelines</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;