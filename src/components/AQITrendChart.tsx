import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Calendar } from 'lucide-react';

const data = [
  { time: '00:00', aqi: 45, pm25: 32 },
  { time: '03:00', aqi: 52, pm25: 38 },
  { time: '06:00', aqi: 78, pm25: 55 },
  { time: '09:00', aqi: 124, pm25: 89 },
  { time: '12:00', aqi: 156, pm25: 112 },
  { time: '15:00', aqi: 178, pm25: 128 },
  { time: '18:00', aqi: 142, pm25: 98 },
  { time: '21:00', aqi: 98, pm25: 68 },
  { time: '24:00', aqi: 67, pm25: 45 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 rounded-xl p-3 shadow-xl">
        <p className="text-sm text-slate-400 mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-sm text-white">AQI: <span className="font-semibold text-cyan-400">{payload[0].value}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-400" />
            <span className="text-sm text-white">PM2.5: <span className="font-semibold text-purple-400">{payload[1]?.value}</span></span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function AQITrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium text-slate-300">AQI Trend Analysis</h3>
          <p className="text-sm text-slate-500 mt-1">24-hour air quality monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-300">Today</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 rounded-lg border border-red-500/20">
            <TrendingUp className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400">+34%</span>
          </div>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="pm25Gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="5 5" strokeOpacity={0.5} />
            <ReferenceLine y={150} stroke="#ef4444" strokeDasharray="5 5" strokeOpacity={0.5} />
            <Area
              type="monotone"
              dataKey="aqi"
              stroke="#22d3ee"
              strokeWidth={2}
              fill="url(#aqiGradient)"
            />
            <Area
              type="monotone"
              dataKey="pm25"
              stroke="#a78bfa"
              strokeWidth={2}
              fill="url(#pm25Gradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400" />
          <span className="text-sm text-slate-400">AQI Index</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-400" />
          <span className="text-sm text-slate-400">PM2.5 Level</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 border-t-2 border-dashed border-amber-500" />
          <span className="text-sm text-slate-400">Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 border-t-2 border-dashed border-red-500" />
          <span className="text-sm text-slate-400">Unhealthy</span>
        </div>
      </div>
    </motion.div>
  );
}