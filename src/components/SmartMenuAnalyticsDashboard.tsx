import { motion } from 'framer-motion';
import {
  BarChart3,
  Clock,
  TrendingUp,
  Users,
  Zap,
  Target,
  Award,
  Activity,
  X,
} from 'lucide-react';

interface AnalyticsData {
  totalEvents: number;
  mostUsed: { nodeId: string; count: number }[];
  timeDistribution: { hour: number; count: number }[];
  conversionRate: number;
  avgSessionTime: number;
}

interface SmartMenuAnalyticsDashboardProps {
  analytics: AnalyticsData;
  pins: string[];
  shortcuts: Array<{ id: string; name: string; usageCount?: number; score: number }>;
  similarUsers: Array<{ userId: string; similarityScore: number; sharedPreferences: number }>;
  recommendations: Array<{ nodeId: string; score: number; source: string; count: number }>;
  skinClasses: Record<string, string>;
  onClose: () => void;
}

export function SmartMenuAnalyticsDashboard({
  analytics,
  pins,
  shortcuts,
  similarUsers,
  recommendations,
  skinClasses,
  onClose,
}: SmartMenuAnalyticsDashboardProps) {
  const maxHourCount = Math.max(...analytics.timeDistribution.map(t => t.count), 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl ${skinClasses.card} p-6`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-6 w-6" />
            <h2 className="text-2xl font-bold">Smart Menu Analytics</h2>
          </div>
          <Button
            variant="secondary"
            className={`${skinClasses.button} h-10 w-10 p-0`}
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            icon={Activity}
            label="Total Events"
            value={analytics.totalEvents.toString()}
            subtitle="All tracked interactions"
            skinClasses={skinClasses}
          />
          <StatCard
            icon={Target}
            label="Conversion Rate"
            value={`${analytics.conversionRate.toFixed(1)}%`}
            subtitle="Completed actions"
            skinClasses={skinClasses}
          />
          <StatCard
            icon={Award}
            label="Pinned Shortcuts"
            value={pins.length.toString()}
            subtitle="Your favorites"
            skinClasses={skinClasses}
          />
          <StatCard
            icon={Users}
            label="Similar Users"
            value={similarUsers.length.toString()}
            subtitle="Learning from peers"
            skinClasses={skinClasses}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className={skinClasses.card}>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5" />
                <h3 className="font-semibold">Most Used Shortcuts</h3>
              </div>
              <div className="space-y-3">
                {analytics.mostUsed.slice(0, 8).map((item, idx) => {
                  const shortcut = shortcuts.find(s => s.id === item.nodeId);
                  const percentage = (item.count / analytics.totalEvents) * 100;
                  return (
                    <div key={item.nodeId} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Badge className={`${skinClasses.badge} text-xs px-1.5 py-0`}>
                            {idx + 1}
                          </Badge>
                          <span className="font-medium">
                            {shortcut?.name || item.nodeId}
                          </span>
                        </div>
                        <span className="text-xs opacity-70">{item.count}x</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.6, delay: idx * 0.05 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className={skinClasses.card}>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5" />
                <h3 className="font-semibold">Usage by Hour</h3>
              </div>
              <div className="space-y-2">
                {analytics.timeDistribution.map((item) => {
                  const percentage = (item.count / maxHourCount) * 100;
                  const isPeak = item.count === maxHourCount;
                  return (
                    <div key={item.hour} className="flex items-center gap-3">
                      <div className="text-xs opacity-70 w-12">
                        {item.hour.toString().padStart(2, '0')}:00
                      </div>
                      <div className="flex-1 h-6 bg-white/5 rounded-full overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.6 }}
                          className={`h-full ${
                            isPeak
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                              : 'bg-gradient-to-r from-slate-500 to-slate-600'
                          }`}
                        />
                        {isPeak && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Zap className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="text-xs opacity-70 w-8 text-right">{item.count}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {recommendations.length > 0 && (
          <Card className={skinClasses.card}>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-5 w-5" />
                <h3 className="font-semibold">Recommended by Similar Users</h3>
                <Badge className={`${skinClasses.badge} text-xs`}>
                  Based on {similarUsers.length} similar user{similarUsers.length > 1 ? 's' : ''}
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recommendations.slice(0, 6).map((rec) => {
                  const shortcut = shortcuts.find(s => s.id === rec.nodeId);
                  return (
                    <div
                      key={rec.nodeId}
                      className={`p-3 rounded-xl ${skinClasses.tile} border`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-sm">
                            {shortcut?.name || rec.nodeId}
                          </div>
                          <div className="text-xs opacity-70 mt-1">
                            {rec.count} user{rec.count > 1 ? 's' : ''} use this
                          </div>
                        </div>
                        <Badge className={`${skinClasses.badge} text-xs`}>
                          {(rec.score * 100).toFixed(0)}%
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        )}

        {similarUsers.length > 0 && (
          <Card className={`${skinClasses.card} mt-6`}>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-5 w-5" />
                <h3 className="font-semibold">Similar Users</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {similarUsers.slice(0, 6).map((user, idx) => (
                  <div
                    key={user.userId}
                    className={`p-3 rounded-xl ${skinClasses.tile} border`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${skinClasses.badge} text-xs px-1.5 py-0`}>
                        #{idx + 1}
                      </Badge>
                      <Badge className={`${skinClasses.badge} text-xs`}>
                        {(user.similarityScore * 100).toFixed(0)}% match
                      </Badge>
                    </div>
                    <div className="text-xs opacity-70">
                      {user.sharedPreferences} shared preference{user.sharedPreferences > 1 ? 's' : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </motion.div>
    </motion.div>
  );
}

interface StatCardProps {
  icon: any;
  label: string;
  value: string;
  subtitle: string;
  skinClasses: Record<string, string>;
}

function StatCard({ icon: Icon, label, value, subtitle, skinClasses }: StatCardProps) {
  return (
    <Card className={skinClasses.card}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className={`${skinClasses.iconWrap}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <div className="text-sm font-medium opacity-90">{label}</div>
        <div className="text-xs opacity-60 mt-1">{subtitle}</div>
      </div>
    </Card>
  );
}
