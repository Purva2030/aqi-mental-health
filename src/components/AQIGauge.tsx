import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Wind, Thermometer, Droplets, Eye } from 'lucide-react';

interface GaugeProps {
  value?: number;
}

export default function AQIGauge({ value = 156 }: GaugeProps) {
  const [currentValue, setCurrentValue] = useState(0);
  
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
  mass: 1
  });

  const displayValue = useTransform(springValue, (latest) => Math.round(latest));

  useEffect(() => {
    springValue.set(value);
    const unsubscribe = displayValue.on("change", (latest) => {
      setCurrentValue(latest);
    });
    return () => unsubscribe();
  }, [value, springValue, displayValue]);

  const getAQIColor = (val: number) => {
    if (val <= 50) return { color: '#10b981', label: 'Good', bg: 'from-emerald-500 to-green-400' };
    if (val <= 100) return { color: '#f59e0b', label: 'Moderate', bg: 'from-amber-500 to-yellow-400' };
    if (val <= 150) return { color: '#f97316', label: 'Unhealthy (Sensitive)', bg: 'from-orange-500 to-amber-400' };
    if (val <= 200) return { color: '#ef4444', label: 'Unhealthy', bg: 'from-red-500 to-orange-400' };
    if (val <= 300) return { color: '#a855f7', label: 'Very Unhealthy', bg: 'from-purple-500 to-pink-400' };
    return { color: '#7f1d1d', label: 'Hazardous', bg: 'from-rose-900 to-red-800' };
  };

  const aqiInfo = getAQIColor(value);

  const metrics = [
    { icon: Wind, label: 'PM2.5', value: '68.2', unit: 'μg/m³' },
    { icon: Thermometer, label: 'Temp', value: '28', unit: '°C' },
    { icon: Droplets, label: 'Humidity', value: '65', unit: '%' },
    { icon: Eye, label: 'Visibility', value: '4.2', unit: 'km' },
  ];

  return (
    <motion.div
      className="h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-slate-300">Air Quality Index</h3>
        <span className={`px-3 py-1 bg-gradient-to-r ${aqiInfo.bg} text-white text-xs font-medium rounded-full`}>
          {aqiInfo.label}
        </span>
      </div>

      {/* Gauge */}
      <div className="relative flex items-center justify-center py-4">
        <svg className="w-56 h-56" viewBox="0 0 200 200">
          {/* Background arc */}
          <path
            d="M 30 100 A 70 70 0 1 1 170 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-slate-700/50"
            strokeLinecap="round"
          />
          {/* Gradient arc */}
          <motion.path
            d="M 30 100 A 70 70 0 1 1 170 100"
            fill="none"
            stroke={aqiInfo.color}
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: currentValue / 500 }}
            transition={{ duration: 0.5 }}
            style={{
              filter: `drop-shadow(0 0 10px ${aqiInfo.color}50)`
            }}
          />
          {/* Tick marks */}
          {[0, 50, 100, 150, 200, 300, 500].map((tick, i) => {
            const angle = -135 + (tick / 500) * 270;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 80 * Math.cos(rad);
            const y1 = 100 + 80 * Math.sin(rad);
            const x2 = 100 + 70 * Math.cos(rad);
            const y2 = 100 + 70 * Math.sin(rad);
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" className="text-slate-600" />
                <text
                  x={100 + 90 * Math.cos(rad)}
                  y={100 + 90 * Math.sin(rad)}
                  fill="currentColor"
                  fontSize="10"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-500"
                >
                  {tick}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-6xl font-bold"
            style={{ color: aqiInfo.color }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            {currentValue}
          </motion.span>
          <span className="text-sm text-slate-400 mt-1">AQI Value</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-2 mt-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="flex flex-col items-center p-2 rounded-xl bg-slate-800/30 border border-slate-700/30"
          >
            <metric.icon className="w-4 h-4 text-slate-400 mb-1" />
            <span className="text-xs text-slate-500">{metric.label}</span>
            <span className="text-sm font-semibold text-white">{metric.value}<span className="text-xs text-slate-400 ml-0.5">{metric.unit}</span></span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}