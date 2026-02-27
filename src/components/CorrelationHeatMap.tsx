import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface CorrelationData {
  factor: string;
  correlation: number;
  impact: 'high' | 'medium' | 'low';
  trend: 'up' | 'down' | 'neutral';
}

const correlationData: CorrelationData[] = [
  { factor: 'PM2.5 Exposure', correlation: 0.78, impact: 'high', trend: 'up' },
  { factor: 'Sleep Duration', correlation: -0.65, impact: 'high', trend: 'down' },
  { factor: 'Anxiety Episodes', correlation: 0.82, impact: 'high', trend: 'up' },
  { factor: 'Cognitive Focus', correlation: -0.54, impact: 'medium', trend: 'down' },
  { factor: 'Physical Activity', correlation: -0.43, impact: 'medium', trend: 'down' },
  { factor: 'Stress Levels', correlation: 0.71, impact: 'high', trend: 'up' },
];

const getHeatColor = (correlation: number) => {
  const abs = Math.abs(correlation);
  if (abs >= 0.7) return correlation > 0 ? 'bg-red-500' : 'bg-emerald-500';
  if (abs >= 0.5) return correlation > 0 ? 'bg-orange-500' : 'bg-teal-500';
  if (abs >= 0.3) return correlation > 0 ? 'bg-amber-500' : 'bg-cyan-500';
  return 'bg-slate-500';
};

const getHeatGlow = (correlation: number) => {
  const abs = Math.abs(correlation);
  if (abs >= 0.7) return correlation > 0 ? 'shadow-red-500/50' : 'shadow-emerald-500/50';
  if (abs >= 0.5) return correlation > 0 ? 'shadow-orange-500/50' : 'shadow-teal-500/50';
  return 'shadow-slate-500/30';
};

export default function CorrelationHeatMap() {
  return (
    <motion.div
      className="h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-slate-300">Correlation Heat Map</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">AQI Impact Factor</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded bg-emerald-500" />
            <div className="w-3 h-3 rounded bg-teal-500" />
            <div className="w-3 h-3 rounded bg-amber-500" />
            <div className="w-3 h-3 rounded bg-orange-500" />
            <div className="w-3 h-3 rounded bg-red-500" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {correlationData.map((item, index) => (
          <motion.div
            key={item.factor}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-slate-300">{item.factor}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${item.correlation > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {item.correlation > 0 ? '+' : ''}{item.correlation.toFixed(2)}
                  </span>
                  {item.trend === 'up' && <TrendingUp className="w-3 h-3 text-red-400" />}
                  {item.trend === 'down' && <TrendingDown className="w-3 h-3 text-emerald-400" />}
                  {item.trend === 'neutral' && <Minus className="w-3 h-3 text-slate-400" />}
                </div>
              </div>
              <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${getHeatColor(item.correlation)} shadow-lg ${getHeatGlow(item.correlation)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.abs(item.correlation) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-white">Strong Correlation Detected</h4>
            <p className="text-xs text-slate-400 mt-1">
              PM2.5 levels show 78% correlation with anxiety episodes. Consider air purification during peak pollution hours.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}