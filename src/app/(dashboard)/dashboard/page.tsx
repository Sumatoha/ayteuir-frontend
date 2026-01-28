'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';
import { useTranslation } from '@/lib/i18n';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import {
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  Zap,
  Hash,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { Mention, Analytics, DailyCount } from '@/types';

export default function DashboardPage() {
  const { user, setUser } = useAuthStore();
  const t = useTranslation();
  const [recentMentions, setRecentMentions] = useState<Mention[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    loadRecentMentions();
    loadAnalytics();
  }, []);

  const loadRecentMentions = async () => {
    const response = await api.getMentions(5, 0);
    if (response.success && response.data) {
      setRecentMentions(response.data.items || []);
    }
  };

  const loadAnalytics = async () => {
    const response = await api.getAnalytics(14);
    if (response.success && response.data) {
      setAnalytics(response.data);
    }
  };

  const prepareChartData = () => {
    if (!analytics) return [];

    const dateMap = new Map<string, { date: string; mentions: number; replies: number; keywords: number }>();

    analytics.mentions_by_day?.forEach((item) => {
      const date = item.date.split('T')[0];
      if (!dateMap.has(date)) {
        dateMap.set(date, { date, mentions: 0, replies: 0, keywords: 0 });
      }
      dateMap.get(date)!.mentions = item.count;
    });

    analytics.replies_by_day?.forEach((item) => {
      const date = item.date.split('T')[0];
      if (!dateMap.has(date)) {
        dateMap.set(date, { date, mentions: 0, replies: 0, keywords: 0 });
      }
      dateMap.get(date)!.replies = item.count;
    });

    analytics.keyword_matches_by_day?.forEach((item) => {
      const date = item.date.split('T')[0];
      if (!dateMap.has(date)) {
        dateMap.set(date, { date, mentions: 0, replies: 0, keywords: 0 });
      }
      dateMap.get(date)!.keywords = item.count;
    });

    return Array.from(dateMap.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => ({
        ...item,
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      }));
  };

  const handleToggleAutoReply = async (enabled: boolean) => {
    setIsToggling(true);
    const response = await api.toggleAutoReply(enabled);
    if (response.success && user) {
      setUser({ ...user, auto_reply_enabled: enabled });
      toast.success(enabled ? t.dashboard.autoReply.enabled : t.dashboard.autoReply.disabled);
    } else {
      toast.error(t.common.error);
    }
    setIsToggling(false);
  };

  const stats = {
    total: recentMentions.length,
    replied: recentMentions.filter((m) => m.status === 'replied').length,
    pending: recentMentions.filter((m) => m.status === 'pending' || m.status === 'processing').length,
    failed: recentMentions.filter((m) => m.status === 'failed').length,
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">{t.dashboard.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          {t.dashboard.subtitle}
        </p>
      </div>

      {/* Auto-reply toggle */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
        <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 sm:py-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-base sm:text-lg">{t.dashboard.autoReply.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {t.dashboard.autoReply.description}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-3 pl-13 sm:pl-0">
            <Badge variant={user?.auto_reply_enabled ? 'default' : 'secondary'} className="text-xs">
              {user?.auto_reply_enabled ? t.dashboard.autoReply.enabled : t.dashboard.autoReply.disabled}
            </Badge>
            <Switch
              checked={user?.auto_reply_enabled || false}
              onCheckedChange={handleToggleAutoReply}
              disabled={isToggling}
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title={t.dashboard.stats.totalMentions}
          value={analytics?.total_mentions || stats.total}
          icon={<MessageSquare className="w-5 h-5" />}
        />
        <StatsCard
          title={t.dashboard.stats.replied}
          value={analytics?.total_replied || stats.replied}
          icon={<CheckCircle className="w-5 h-5" />}
          color="green"
        />
        <StatsCard
          title="Keyword Matches"
          value={analytics?.total_keyword_matches || 0}
          icon={<Hash className="w-5 h-5" />}
          color="purple"
        />
        <StatsCard
          title={t.dashboard.stats.failed}
          value={stats.failed}
          icon={<AlertCircle className="w-5 h-5" />}
          color="red"
        />
      </div>

      {/* Analytics Chart */}
      {analytics && (
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Activity Overview
            </CardTitle>
            <CardDescription>
              Mentions, replies, and keyword matches over the last 14 days
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prepareChartData()} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    className="text-muted-foreground"
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    className="text-muted-foreground"
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="mentions"
                    name="Mentions"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="replies"
                    name="Replies"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="keywords"
                    name="Keywords"
                    stroke="#a855f7"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent mentions */}
      <Card>
        <CardHeader>
          <CardTitle>{t.dashboard.recentMentions}</CardTitle>
          <CardDescription>{t.dashboard.subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          {recentMentions.length > 0 ? (
            <div className="space-y-4">
              {recentMentions.map((mention) => (
                <MentionItem key={mention.id} mention={mention} t={t} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>{t.dashboard.noMentions}</p>
              <p className="text-sm">{t.dashboard.noMentionsDesc}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  trend,
  color = 'primary',
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: string;
  color?: 'primary' | 'green' | 'yellow' | 'red' | 'purple';
}) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    green: 'bg-green-500/10 text-green-500',
    yellow: 'bg-yellow-500/10 text-yellow-500',
    red: 'bg-red-500/10 text-red-500',
    purple: 'bg-purple-500/10 text-purple-500',
  };

  return (
    <Card>
      <CardContent className="p-4 sm:pt-6 sm:px-6">
        <div className="flex items-center justify-between">
          <div className={`p-1.5 sm:p-2 rounded-lg ${colorClasses[color]}`}>{icon}</div>
          {trend && (
            <div className="flex items-center text-green-500 text-xs sm:text-sm">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              {trend}
            </div>
          )}
        </div>
        <div className="mt-3 sm:mt-4">
          <p className="text-2xl sm:text-3xl font-bold">{value}</p>
          <p className="text-xs sm:text-sm text-muted-foreground truncate">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function MentionItem({ mention, t }: { mention: Mention; t: ReturnType<typeof useTranslation> }) {
  const statusConfig = {
    pending: { color: 'bg-yellow-500', label: t.mentions.status.pending },
    processing: { color: 'bg-blue-500', label: t.mentions.status.processing },
    replied: { color: 'bg-green-500', label: t.mentions.status.replied },
    skipped: { color: 'bg-gray-500', label: t.mentions.status.skipped },
    failed: { color: 'bg-red-500', label: t.mentions.status.failed },
  };

  const config = statusConfig[mention.status];

  return (
    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${config.color}`} />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
          <span className="font-medium text-sm sm:text-base">@{mention.author.username}</span>
          <Badge variant="outline" className="text-[10px] sm:text-xs">
            {mention.analysis?.mention_type || 'unknown'}
          </Badge>
          <Badge variant="secondary" className="text-[10px] sm:text-xs sm:hidden">
            {config.label}
          </Badge>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{mention.content}</p>
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          {new Date(mention.created_at).toLocaleDateString()}
        </p>
      </div>
      <Badge variant="secondary" className="hidden sm:inline-flex flex-shrink-0">{config.label}</Badge>
    </div>
  );
}
