import { motion } from 'framer-motion';
import { MapPin, Navigation, Cloud, Wind } from 'lucide-react';

const locations = [
  { name: 'Downtown Core', aqi: 156, status: 'Unhealthy', trend: '+12%' },
  { name: 'Suburban Area', aqi: 78, status: 'Moderate', trend: '-5%' },
  { name: 'Industrial Zone', aqi: 198, status: 'Very Unhealthy', trend: '+28%' },
  { name: 'Park District', aqi: 42, status: 'Good', trend: '-8%' },
];

const getStatusColor = (aqi: number) => {
  if (aqi <= 50) return 'text-emerald-400';
  if (aqi <= 100) return 'text-amber-400';
  if (aqi <= 150) return 'text-orange-400';
  return 'text-red-400';
};

export default function LocationPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-slate-300">Location Monitor</h3>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Navigation className="w-3 h-3" />
          <span>Live</span>
        </div>
      </div>

      <div className="space-y-3">
        {locations.map((location, index) => (
          <motion.div
            key={location.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center group-hover:bg-slate-700 transition-colors">
              <MapPin className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white truncate">{location.name}</span>
                <span className={`text-sm font-semibold ${getStatusColor(location.aqi)}`}>{location.aqi}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-xs text-slate-500">{location.status}</span>
                <span className={`text-xs ${location.trend.startsWith('+') ? 'text-red-400' : 'text-emerald-400'}`}>
                  {location.trend}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weather Info */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-800/30">
            <Cloud className="w-4 h-4 text-slate-400" />
            <div>
              <div className="text-xs text-slate-500">Weather</div>
              <div className="text-sm text-white">Partly Cloudy</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-800/30">
            <Wind className="w-4 h-4 text-slate-400" />
            <div>
              <div className="text-xs text-slate-500">Wind</div>
              <div className="text-sm text-white">12 km/h NW</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}