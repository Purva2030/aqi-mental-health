import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { GitCompare, ArrowRight } from 'lucide-react';

const data = [
  { week: 'W1', aqi: 45, anxiety: 22, sleep: 7.5, focus: 85 },
  { week: 'W2', aqi: 78, anxiety: 35, sleep: 6.2, focus: 72 },
  { week: 'W3', aqi: 156, anxiety: 58, sleep: 4.8, focus: 45 },
  { week: 'W4', aqi: 98, anxiety: 42, sleep: 5.5, focus: 62 },
  { week: 'W5', aqi: 52, anxiety: 28, sleep: 7.0, focus: 80 },
  { week: 'W6', aqi: 134, anxiety: 48, sleep: 5.2, focus: 55 },
  { week: 'W7', aqi: 68, anxiety: 32, sleep: 6.5, focus: 75 },
  { week: 'W8', aqi: 42, anxiety: 20, sleep: 7.8, focus: 88 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 rounded-xl p-4 shadow-xl">
        <p className="text-sm text-slate-400 mb-3 font-medium">{label}</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-300">AQI Level</span>
            <span className="font-semibold text-cyan-400">{payload[0].value}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-300">Anxiety Score</span>
            <span className="font-semibold text-red-400">{payload[1].value}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-300">Sleep Hours</span>
            <span className="font-semibold text-purple-400">{payload[2].value}h</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-300">Focus Score</span>
            <span className="font-semibold text-emerald-400">{payload[3].value}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function CorrelationChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
            <GitCompare className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-slate-300">AQI × Mental Health Correlation</h3>
            <p className="text-sm text-slate-500">8-week longitudinal analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700/50">
          <span className="text-sm text-slate-400">Correlation strength:</span>
          <span className="text-sm font-semibold text-red-400">0.82</span>
          <ArrowRight className="w-4 h-4 text-slate-500" />
          <span className="text-sm font-medium text-red-400">Very Strong</span>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              domain={[0, 200]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="aqi"
              name="AQI"
              stroke="#22d3ee"
              strokeWidth={3}
              dot={{ fill: '#22d3ee', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#22d3ee' }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="anxiety"
              name="Anxiety"
              stroke="#f87171"
              strokeWidth={2}
              dot={{ fill: '#f87171', strokeWidth: 2, r: 3 }}
              strokeDasharray="5 5"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="sleep"
              name="Sleep"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={{ fill: '#a78bfa', strokeWidth: 2, r: 3 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="focus"
              name="Focus"
              stroke="#34d399"
              strokeWidth={2}
              dot={{ fill: '#34d399', strokeWidth: 2, r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Key Insight */}
      <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-slate-800/50 to-slate-700/30 border border-slate-700/50">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-amber-400 text-sm font-bold">!</span>
          </div>
          <p className="text-sm text-slate-300">
            <span className="font-medium text-white">Key Insight: </span>
            Weeks with AQI above 100 show a 45% average increase in anxiety scores and 28% decrease in sleep quality. 
            Consider implementing mitigation strategies during high pollution periods.
          </p>
        </div>
      </div>
    </motion.div>
  );
}