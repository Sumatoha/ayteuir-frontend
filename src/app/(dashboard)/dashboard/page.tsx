'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import {
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type { Mention } from '@/types';

export default function DashboardPage() {
  const { user, setUser } = useAuthStore();
  const [recentMentions, setRecentMentions] = useState<Mention[]>([]);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    loadRecentMentions();
  }, []);

  const loadRecentMentions = async () => {
    const response = await api.getMentions(5, 0);
    if (response.success && response.data) {
      setRecentMentions(response.data.items || []);
    }
  };

  const handleToggleAutoReply = async (enabled: boolean) => {
    setIsToggling(true);
    const response = await api.toggleAutoReply(enabled);
    if (response.success && user) {
      setUser({ ...user, auto_reply_enabled: enabled });
      toast.success(enabled ? 'Auto-reply enabled' : 'Auto-reply disabled');
    } else {
      toast.error('Failed to update setting');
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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {user?.display_name || user?.username}
        </p>
      </div>

      {/* Auto-reply toggle */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
        <CardContent className="flex items-center justify-between py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Auto-Reply</h3>
              <p className="text-sm text-muted-foreground">
                Automatically respond to mentions on Threads
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={user?.auto_reply_enabled ? 'default' : 'secondary'}>
              {user?.auto_reply_enabled ? 'Active' : 'Paused'}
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
      <div className="grid gap-4 md:grid-cols-4">
        <StatsCard
          title="Total Mentions"
          value={stats.total}
          icon={<MessageSquare className="w-5 h-5" />}
          trend="+12%"
        />
        <StatsCard
          title="Replied"
          value={stats.replied}
          icon={<CheckCircle className="w-5 h-5" />}
          color="green"
        />
        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={<Clock className="w-5 h-5" />}
          color="yellow"
        />
        <StatsCard
          title="Failed"
          value={stats.failed}
          icon={<AlertCircle className="w-5 h-5" />}
          color="red"
        />
      </div>

      {/* Recent mentions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Mentions</CardTitle>
          <CardDescription>Latest mentions from your Threads account</CardDescription>
        </CardHeader>
        <CardContent>
          {recentMentions.length > 0 ? (
            <div className="space-y-4">
              {recentMentions.map((mention) => (
                <MentionItem key={mention.id} mention={mention} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No mentions yet</p>
              <p className="text-sm">Mentions will appear here when you receive them</p>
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
  color?: 'primary' | 'green' | 'yellow' | 'red';
}) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    green: 'bg-green-500/10 text-green-500',
    yellow: 'bg-yellow-500/10 text-yellow-500',
    red: 'bg-red-500/10 text-red-500',
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>{icon}</div>
          {trend && (
            <div className="flex items-center text-green-500 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend}
            </div>
          )}
        </div>
        <div className="mt-4">
          <p className="text-3xl font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function MentionItem({ mention }: { mention: Mention }) {
  const statusConfig = {
    pending: { color: 'bg-yellow-500', label: 'Pending' },
    processing: { color: 'bg-blue-500', label: 'Processing' },
    replied: { color: 'bg-green-500', label: 'Replied' },
    skipped: { color: 'bg-gray-500', label: 'Skipped' },
    failed: { color: 'bg-red-500', label: 'Failed' },
  };

  const config = statusConfig[mention.status];

  return (
    <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className={`w-2 h-2 rounded-full mt-2 ${config.color}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium">@{mention.author.username}</span>
          <Badge variant="outline" className="text-xs">
            {mention.analysis?.mention_type || 'unknown'}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground truncate">{mention.content}</p>
        <p className="text-xs text-muted-foreground mt-1">
          {new Date(mention.created_at).toLocaleDateString()}
        </p>
      </div>
      <Badge variant="secondary">{config.label}</Badge>
    </div>
  );
}
