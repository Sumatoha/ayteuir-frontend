'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { api } from '@/lib/api';
import { useTranslation } from '@/lib/i18n';
import { toast } from 'sonner';
import {
  MessageSquare,
  RefreshCw,
  Search,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Download,
} from 'lucide-react';
import type { Mention, MentionStatus } from '@/types';

export default function MentionsPage() {
  const t = useTranslation();
  const [mentions, setMentions] = useState<Mention[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedMention, setSelectedMention] = useState<Mention | null>(null);
  const [filter, setFilter] = useState<MentionStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const limit = 10;

  useEffect(() => {
    loadMentions();
  }, [page]);

  const loadMentions = async () => {
    setIsLoading(true);
    const response = await api.getMentions(limit, page * limit);
    if (response.success && response.data) {
      setMentions(response.data.items || []);
    }
    setIsLoading(false);
  };

  const handleRetry = async (id: string) => {
    const response = await api.retryMention(id);
    if (response.success) {
      toast.success(t.mentions.retryInitiated);
      loadMentions();
    } else {
      toast.error(t.mentions.retryError);
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    const response = await api.syncMentions();
    if (response.success && response.data) {
      const { threads_checked, new_mentions, skipped } = response.data;
      toast.success(
        t.mentions.syncComplete
          .replace('{new}', String(new_mentions))
          .replace('{checked}', String(threads_checked))
          .replace('{skipped}', String(skipped))
      );
      loadMentions();
    } else {
      toast.error(t.mentions.syncError);
    }
    setIsSyncing(false);
  };

  const filteredMentions = mentions.filter((mention) => {
    const matchesFilter = filter === 'all' || mention.status === filter;
    const matchesSearch =
      !search ||
      mention.content.toLowerCase().includes(search.toLowerCase()) ||
      mention.author.username.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">{t.mentions.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          {t.mentions.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t.mentions.searchPlaceholder}
              className="pl-10 h-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filter} onValueChange={(v) => setFilter(v as MentionStatus | 'all')}>
            <SelectTrigger className="w-full sm:w-[180px] h-10">
              <SelectValue placeholder={t.mentions.filterByStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.mentions.allStatuses}</SelectItem>
              <SelectItem value="pending">{t.mentions.status.pending}</SelectItem>
              <SelectItem value="processing">{t.mentions.status.processing}</SelectItem>
              <SelectItem value="replied">{t.mentions.status.replied}</SelectItem>
              <SelectItem value="skipped">{t.mentions.status.skipped}</SelectItem>
              <SelectItem value="failed">{t.mentions.status.failed}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2 sm:gap-4">
          <Button variant="outline" onClick={loadMentions} className="flex-1 sm:flex-none h-10">
            <RefreshCw className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">{t.common.refresh}</span>
          </Button>
          <Button onClick={handleSync} disabled={isSyncing} className="flex-1 sm:flex-none h-10">
            <Download className={`w-4 h-4 sm:mr-2 ${isSyncing ? 'animate-pulse' : ''}`} />
            <span className="hidden sm:inline">{isSyncing ? t.mentions.syncing : t.mentions.pullFromThreads}</span>
            <span className="sm:hidden">{isSyncing ? '...' : 'Sync'}</span>
          </Button>
        </div>
      </div>

      {/* Mentions list */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">{t.mentions.title}</CardTitle>
          <CardDescription className="text-sm">
            {filteredMentions.length} {t.mentions.title.toLowerCase()}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
          {isLoading ? (
            <div className="space-y-3 sm:space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-muted/30">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-muted flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-1/4" />
                    <div className="h-4 bg-muted rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredMentions.length > 0 ? (
            <div className="space-y-2">
              {filteredMentions.map((mention) => (
                <MentionRow
                  key={mention.id}
                  mention={mention}
                  onClick={() => setSelectedMention(mention)}
                  onRetry={handleRetry}
                  t={t}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-muted-foreground/50" />
              <p className="text-sm sm:text-base text-muted-foreground">{t.mentions.noMentions}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-xs sm:text-sm text-muted-foreground">
          Page {page + 1}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="h-9 px-2 sm:px-3"
          >
            <ChevronLeft className="w-4 h-4 sm:mr-1" />
            <span className="hidden sm:inline">{t.common.previous}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={mentions.length < limit}
            className="h-9 px-2 sm:px-3"
          >
            <span className="hidden sm:inline">{t.common.next}</span>
            <ChevronRight className="w-4 h-4 sm:ml-1" />
          </Button>
        </div>
      </div>

      {/* Detail Dialog */}
      <MentionDetailDialog
        mention={selectedMention}
        onClose={() => setSelectedMention(null)}
        onRetry={handleRetry}
        t={t}
      />
    </div>
  );
}

function MentionRow({
  mention,
  onClick,
  onRetry,
  t,
}: {
  mention: Mention;
  onClick: () => void;
  onRetry: (id: string) => void;
  t: ReturnType<typeof useTranslation>;
}) {
  const statusConfig: Record<MentionStatus, { icon: React.ReactNode; color: string; label: string }> = {
    pending: { icon: <Clock className="w-4 h-4" />, color: 'text-yellow-500', label: t.mentions.status.pending },
    processing: { icon: <RefreshCw className="w-4 h-4 animate-spin" />, color: 'text-blue-500', label: t.mentions.status.processing },
    replied: { icon: <CheckCircle className="w-4 h-4" />, color: 'text-green-500', label: t.mentions.status.replied },
    skipped: { icon: <XCircle className="w-4 h-4" />, color: 'text-gray-500', label: t.mentions.status.skipped },
    failed: { icon: <AlertCircle className="w-4 h-4" />, color: 'text-red-500', label: t.mentions.status.failed },
  };

  const config = statusConfig[mention.status];

  return (
    <div
      className="flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      <div className={`flex-shrink-0 mt-0.5 sm:mt-0 ${config.color}`}>{config.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
          <span className="font-medium text-sm sm:text-base">@{mention.author.username}</span>
          {mention.analysis && (
            <Badge variant="outline" className="text-[10px] sm:text-xs">
              {mention.analysis.mention_type}
            </Badge>
          )}
          <span className="text-[10px] sm:text-xs text-muted-foreground sm:hidden">
            {new Date(mention.created_at).toLocaleDateString()}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 sm:truncate">{mention.content}</p>
        {mention.status === 'failed' && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 h-8 px-2 sm:hidden"
            onClick={(e) => {
              e.stopPropagation();
              onRetry(mention.id);
            }}
          >
            <RefreshCw className="w-3 h-3 mr-1" />
            {t.common.retry}
          </Button>
        )}
      </div>
      <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
        <span className="text-xs text-muted-foreground">
          {new Date(mention.created_at).toLocaleDateString()}
        </span>
        {mention.status === 'failed' && (
          <Button
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100 h-8"
            onClick={(e) => {
              e.stopPropagation();
              onRetry(mention.id);
            }}
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            {t.common.retry}
          </Button>
        )}
      </div>
    </div>
  );
}

function MentionDetailDialog({
  mention,
  onClose,
  onRetry,
  t,
}: {
  mention: Mention | null;
  onClose: () => void;
  onRetry: (id: string) => void;
  t: ReturnType<typeof useTranslation>;
}) {
  if (!mention) return null;

  return (
    <Dialog open={!!mention} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{t.mentions.detail.title}</DialogTitle>
          <DialogDescription className="text-sm">
            {t.mentions.detail.from} @{mention.author.username}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2 sm:py-4">
          {/* Content */}
          <div>
            <h4 className="text-sm font-medium mb-2">{t.mentions.detail.content}</h4>
            <p className="text-xs sm:text-sm p-2.5 sm:p-3 rounded-lg bg-muted/30">{mention.content}</p>
          </div>

          {/* Analysis */}
          {mention.analysis && (
            <div>
              <h4 className="text-sm font-medium mb-2">{t.mentions.detail.aiAnalysis}</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 sm:p-3 rounded-lg bg-muted/30">
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{t.mentions.detail.type}</p>
                  <p className="text-sm sm:text-base font-medium capitalize">{mention.analysis.mention_type}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-lg bg-muted/30">
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{t.mentions.detail.sentiment}</p>
                  <p className="text-sm sm:text-base font-medium">{mention.analysis.sentiment.toFixed(2)}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-lg bg-muted/30">
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{t.mentions.detail.urgency}</p>
                  <p className="text-sm sm:text-base font-medium capitalize">{mention.analysis.urgency}</p>
                </div>
                <div className="p-2.5 sm:p-3 rounded-lg bg-muted/30">
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{t.mentions.detail.intent}</p>
                  <p className="text-sm sm:text-base font-medium capitalize">{mention.analysis.intent.replace('_', ' ')}</p>
                </div>
              </div>
              {mention.analysis.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {mention.analysis.keywords.map((kw) => (
                    <Badge key={kw} variant="secondary" className="text-[10px] sm:text-xs">
                      {kw}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Status */}
          <div>
            <h4 className="text-sm font-medium mb-2">{t.mentions.detail.status}</h4>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={mention.status === 'replied' ? 'default' : 'secondary'} className="text-xs">
                {mention.status}
              </Badge>
              {mention.skip_reason && (
                <span className="text-xs sm:text-sm text-muted-foreground">{mention.skip_reason}</span>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <div>
              {t.mentions.detail.received}: {new Date(mention.webhook_received_at).toLocaleString()}
            </div>
            {mention.processed_at && (
              <div>
                {t.mentions.detail.processed}: {new Date(mention.processed_at).toLocaleString()}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 sm:justify-between">
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <a
              href={`https://threads.net/@${mention.author.username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              {t.mentions.detail.viewOnThreads}
            </a>
          </Button>
          {mention.status === 'failed' && (
            <Button onClick={() => onRetry(mention.id)} className="w-full sm:w-auto">
              <RefreshCw className="w-4 h-4 mr-2" />
              {t.common.retry}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
