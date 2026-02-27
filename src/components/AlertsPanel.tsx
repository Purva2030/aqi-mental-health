import { motion } from 'framer-motion';
import { AlertTriangle, Bell, Shield, Zap } from 'lucide-react';

const alerts = [
  {
    type: 'critical',
    title: 'High PM2.5 Alert',
    message: 'PM2.5 levels exceed 150 μg/m³. Reduce outdoor activities.',
    time: '2 min ago'
  },
  {
    type: 'warning',
    title: 'Mental Health Advisory',
    message: 'Anxiety correlation detected. Consider indoor activities.',
    time: '15 min ago'
  },
  {
    type: 'info',
    title: 'Air Purification Recommended',
    message: 'Indoor air quality improvement suggested.',
    time: '1 hour ago'
  }
];

const getAlertStyle = (type: string) => {
  switch (type) {
    case 'critical':
      return {
        bg: 'bg-red-500/10',
        border: 'border-red-500/30',
        icon: 'bg-red-500/20 text-red-400',
        title: 'text-red-400'
      };
    case 'warning':
      return {
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/30',
        icon: 'bg-amber-500/20 text-amber-400',
        title: 'text-amber-400'
      };
    default:
      return {
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-500/30',
        icon: 'bg-cyan-500/20 text-cyan-400',
        title: 'text-cyan-400'
      };
  }
};

export default function AlertsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-slate-300">Alerts & Insights</h3>
        <div className="relative">
          <Bell className="w-5 h-5 text-slate-400" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const style = getAlertStyle(alert.type);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-xl ${style.bg} border ${style.border}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${style.icon} flex items-center justify-center flex-shrink-0`}>
                  {alert.type === 'critical' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : alert.type === 'warning' ? (
                    <Zap className="w-4 h-4" />
                  ) : (
                    <Shield className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${style.title}`}>{alert.title}</span>
                    <span className="text-xs text-slate-500">{alert.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{alert.message}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Action Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-2.5 px-4 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border border-cyan-500/30 rounded-xl text-sm text-cyan-400 font-medium hover:from-cyan-500/30 hover:to-teal-500/30 transition-all"
      >
        View All Alerts
      </motion.button>
    </motion.div>
  );
}