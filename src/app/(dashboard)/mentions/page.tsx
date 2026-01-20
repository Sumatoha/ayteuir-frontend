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
      toast.success('Retry initiated');
      loadMentions();
    } else {
      toast.error('Failed to retry');
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    const response = await api.syncMentions();
    if (response.success && response.data) {
      const { threads_checked, new_mentions, skipped, errors } = response.data;
      toast.success(
        `Sync complete: ${new_mentions} new mentions found (${threads_checked} threads checked, ${skipped} skipped${errors > 0 ? `, ${errors} errors` : ''})`
      );
      loadMentions();
    } else {
      toast.error('Failed to sync mentions');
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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Mentions</h1>
        <p className="text-muted-foreground mt-1">
          View and manage all mentions from your Threads account
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search mentions..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={(v) => setFilter(v as MentionStatus | 'all')}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="replied">Replied</SelectItem>
            <SelectItem value="skipped">Skipped</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={loadMentions}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
        <Button onClick={handleSync} disabled={isSyncing}>
          <Download className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-pulse' : ''}`} />
          {isSyncing ? 'Syncing...' : 'Pull from Threads'}
        </Button>
      </div>

      {/* Mentions list */}
      <Card>
        <CardHeader>
          <CardTitle>All Mentions</CardTitle>
          <CardDescription>
            Showing {filteredMentions.length} mentions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse flex gap-4 p-4 rounded-lg bg-muted/30">
                  <div className="w-10 h-10 rounded-full bg-muted" />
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
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">No mentions found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {page + 1}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={mentions.length < limit}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Detail Dialog */}
      <MentionDetailDialog
        mention={selectedMention}
        onClose={() => setSelectedMention(null)}
        onRetry={handleRetry}
      />
    </div>
  );
}

function MentionRow({
  mention,
  onClick,
  onRetry,
}: {
  mention: Mention;
  onClick: () => void;
  onRetry: (id: string) => void;
}) {
  const statusConfig: Record<MentionStatus, { icon: React.ReactNode; color: string; label: string }> = {
    pending: { icon: <Clock className="w-4 h-4" />, color: 'text-yellow-500', label: 'Pending' },
    processing: { icon: <RefreshCw className="w-4 h-4 animate-spin" />, color: 'text-blue-500', label: 'Processing' },
    replied: { icon: <CheckCircle className="w-4 h-4" />, color: 'text-green-500', label: 'Replied' },
    skipped: { icon: <XCircle className="w-4 h-4" />, color: 'text-gray-500', label: 'Skipped' },
    failed: { icon: <AlertCircle className="w-4 h-4" />, color: 'text-red-500', label: 'Failed' },
  };

  const config = statusConfig[mention.status];

  return (
    <div
      className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      <div className={`flex-shrink-0 ${config.color}`}>{config.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium">@{mention.author.username}</span>
          {mention.analysis && (
            <Badge variant="outline" className="text-xs">
              {mention.analysis.mention_type}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground truncate">{mention.content}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">
          {new Date(mention.created_at).toLocaleDateString()}
        </span>
        {mention.status === 'failed' && (
          <Button
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              onRetry(mention.id);
            }}
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Retry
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
}: {
  mention: Mention | null;
  onClose: () => void;
  onRetry: (id: string) => void;
}) {
  if (!mention) return null;

  return (
    <Dialog open={!!mention} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Mention Details</DialogTitle>
          <DialogDescription>
            From @{mention.author.username}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {/* Content */}
          <div>
            <h4 className="text-sm font-medium mb-2">Content</h4>
            <p className="text-sm p-3 rounded-lg bg-muted/30">{mention.content}</p>
          </div>

          {/* Analysis */}
          {mention.analysis && (
            <div>
              <h4 className="text-sm font-medium mb-2">AI Analysis</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="font-medium capitalize">{mention.analysis.mention_type}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">Sentiment</p>
                  <p className="font-medium">{mention.analysis.sentiment.toFixed(2)}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">Urgency</p>
                  <p className="font-medium capitalize">{mention.analysis.urgency}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">Intent</p>
                  <p className="font-medium capitalize">{mention.analysis.intent.replace('_', ' ')}</p>
                </div>
              </div>
              {mention.analysis.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {mention.analysis.keywords.map((kw) => (
                    <Badge key={kw} variant="secondary" className="text-xs">
                      {kw}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Status */}
          <div>
            <h4 className="text-sm font-medium mb-2">Status</h4>
            <div className="flex items-center gap-2">
              <Badge variant={mention.status === 'replied' ? 'default' : 'secondary'}>
                {mention.status}
              </Badge>
              {mention.skip_reason && (
                <span className="text-sm text-muted-foreground">{mention.skip_reason}</span>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="flex gap-4 text-sm text-muted-foreground">
            <div>
              Received: {new Date(mention.webhook_received_at).toLocaleString()}
            </div>
            {mention.processed_at && (
              <div>
                Processed: {new Date(mention.processed_at).toLocaleString()}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <a
              href={`https://threads.net/@${mention.author.username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View on Threads
            </a>
          </Button>
          {mention.status === 'failed' && (
            <Button onClick={() => onRetry(mention.id)}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
