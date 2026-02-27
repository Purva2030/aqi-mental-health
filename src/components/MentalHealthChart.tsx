import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Brain, Activity } from 'lucide-react';

const data = [
  { day: 'Mon', score: 72, aqi: 45 },
  { day: 'Tue', score: 68, aqi: 78 },
  { day: 'Wed', score: 45, aqi: 156 },
  { day: 'Thu', score: 52, aqi: 134 },
  { day: 'Fri', score: 78, aqi: 56 },
  { day: 'Sat', score: 85, aqi: 42 },
  { day: 'Sun', score: 82, aqi: 48 },
];

const getBarColor = (score: number) => {
  if (score >= 70) return '#10b981';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 rounded-xl p-3 shadow-xl">
        <p className="text-sm text-slate-400 mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Brain className="w-3 h-3 text-emerald-400" />
            <span className="text-sm text-white">Wellness: <span className="font-semibold text-emerald-400">{payload[0].value}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span className="text-sm text-white">AQI: <span className="font-semibold text-cyan-400">{payload[1]?.value}</span></span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function MentalHealthChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium text-slate-300">Mental Wellness Score</h3>
          <p className="text-sm text-slate-500 mt-1">Weekly wellness vs AQI correlation</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
            <span className="text-sm text-emerald-400">Avg: 68.9</span>
          </div>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={8}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={40}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
              ))}
            </Bar>
            <Bar dataKey="aqi" fill="#334155" radius={[6, 6, 0, 0]} maxBarSize={40} opacity={0.5} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-emerald-500" />
          <span className="text-sm text-slate-400">Good (70+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-500" />
          <span className="text-sm text-slate-400">Moderate (50-69)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-sm text-slate-400">Low (&lt;50)</span>
        </div>
      </div>
    </motion.div>
  );
}