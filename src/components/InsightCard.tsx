import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertTriangle, Moon, Brain, Heart } from 'lucide-react';

interface InsightCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend: 'up' | 'down';
  color: 'red' | 'purple' | 'amber' | 'emerald';
  icon: 'alert' | 'moon' | 'brain' | 'heart';
}

const colorClasses = {
  red: {
    bg: 'from-red-500/20 to-rose-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    icon: 'bg-red-500/20',
    glow: 'shadow-red-500/20'
  },
  purple: {
    bg: 'from-purple-500/20 to-violet-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    icon: 'bg-purple-500/20',
    glow: 'shadow-purple-500/20'
  },
  amber: {
    bg: 'from-amber-500/20 to-orange-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    icon: 'bg-amber-500/20',
    glow: 'shadow-amber-500/20'
  },
  emerald: {
    bg: 'from-emerald-500/20 to-teal-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    icon: 'bg-emerald-500/20',
    glow: 'shadow-emerald-500/20'
  }
};

const icons = {
  alert: AlertTriangle,
  moon: Moon,
  brain: Brain,
  heart: Heart
};

export default function InsightCard({ title, value, subtitle, trend, color, icon }: InsightCardProps) {
  const Icon = icons[icon];
  const colors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-xl rounded-2xl border ${colors.border} p-5 shadow-lg ${colors.glow}`}
    >
      {/* Background glow effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${colors.text}`} />
          </div>
          <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-red-400' : 'text-emerald-400'}`}>
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
          </div>
        </div>

        <h3 className="text-sm font-medium text-slate-300 mb-1">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-bold ${colors.text}`}>{value}</span>
        </div>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>

      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)`,
          backgroundSize: '200% 100%'
        }}
        animate={{
          backgroundPosition: ['200% 0', '-200% 0']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </motion.div>
  );
}