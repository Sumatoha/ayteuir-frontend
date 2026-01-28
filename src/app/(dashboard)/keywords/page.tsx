'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { api } from '@/lib/api';
import { useTranslation } from '@/lib/i18n';
import { toast } from 'sonner';
import {
  Search,
  Plus,
  RefreshCw,
  Trash2,
  ExternalLink,
  Hash,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import type { KeywordWatch, KeywordMatch } from '@/types';

export default function KeywordsPage() {
  const t = useTranslation();
  const [watches, setWatches] = useState<KeywordWatch[]>([]);
  const [matches, setMatches] = useState<KeywordMatch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPolling, setIsPolling] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<KeywordMatch | null>(null);
  const [page, setPage] = useState(0);
  const limit = 10;

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadMatches();
  }, [page]);

  const loadData = async () => {
    setIsLoading(true);
    await Promise.all([loadWatches(), loadMatches()]);
    setIsLoading(false);
  };

  const loadWatches = async () => {
    const response = await api.getKeywordWatches();
    if (response.success && response.data) {
      setWatches(response.data);
    }
  };

  const loadMatches = async () => {
    const response = await api.getKeywordMatches(limit, page * limit);
    if (response.success && response.data) {
      setMatches(response.data.items || []);
    }
  };

  const handleAddKeyword = async () => {
    if (!newKeyword.trim()) return;

    const response = await api.createKeywordWatch(newKeyword.trim());
    if (response.success) {
      toast.success('Keyword added successfully');
      setNewKeyword('');
      setIsAddDialogOpen(false);
      loadWatches();
    } else {
      toast.error(response.error?.message || 'Failed to add keyword');
    }
  };

  const handleToggleWatch = async (id: string, isActive: boolean) => {
    const response = await api.updateKeywordWatch(id, { is_active: isActive });
    if (response.success) {
      loadWatches();
    } else {
      toast.error('Failed to update keyword');
    }
  };

  const handleDeleteWatch = async (id: string) => {
    const response = await api.deleteKeywordWatch(id);
    if (response.success) {
      toast.success('Keyword deleted');
      loadWatches();
    } else {
      toast.error('Failed to delete keyword');
    }
  };

  const handlePoll = async () => {
    setIsPolling(true);
    const response = await api.pollKeywords();
    if (response.success && response.data) {
      const { keywords_polled, new_matches, errors } = response.data;
      toast.success(
        `Searched ${keywords_polled} keywords. Found ${new_matches} new matches.${errors > 0 ? ` ${errors} errors.` : ''}`
      );
      loadData();
    } else {
      toast.error(response.error?.message || 'Failed to poll keywords');
    }
    setIsPolling(false);
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Keyword Tracking</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Monitor posts mentioning your brand without @tags
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex-1 sm:flex-none">
                <Plus className="w-4 h-4 mr-2" />
                Add Keyword
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Keyword</DialogTitle>
                <DialogDescription>
                  Enter a keyword to track mentions of your brand or business
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Input
                  placeholder="e.g., your business name"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddKeyword()}
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddKeyword} disabled={!newKeyword.trim()}>
                  Add Keyword
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline" onClick={handlePoll} disabled={isPolling}>
            <Search className={`w-4 h-4 mr-2 ${isPolling ? 'animate-spin' : ''}`} />
            {isPolling ? 'Searching...' : 'Search Now'}
          </Button>
        </div>
      </div>

      {/* Keyword Watches */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
            <Hash className="w-5 h-5" />
            Tracked Keywords
          </CardTitle>
          <CardDescription>
            {watches.length} keyword{watches.length !== 1 ? 's' : ''} being monitored
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse h-16 bg-muted/30 rounded-lg" />
              ))}
            </div>
          ) : watches.length > 0 ? (
            <div className="space-y-2">
              {watches.map((watch) => (
                <div
                  key={watch.id}
                  className="flex items-center justify-between p-3 sm:p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Hash className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{watch.keyword}</p>
                      <p className="text-xs text-muted-foreground">
                        {watch.match_count} matches
                        {watch.last_polled_at && (
                          <> &bull; Last checked: {new Date(watch.last_polled_at).toLocaleString()}</>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={watch.is_active}
                      onCheckedChange={(checked) => handleToggleWatch(watch.id, checked)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteWatch(watch.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Hash className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">No keywords tracked yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add keywords to monitor posts about your brand
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Matches */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Recent Matches
          </CardTitle>
          <CardDescription>
            Posts found containing your tracked keywords
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          {matches.length > 0 ? (
            <div className="space-y-2">
              {matches.map((match) => (
                <div
                  key={match.id}
                  className="p-3 sm:p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedMatch(match)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">@{match.author.username}</span>
                        <Badge variant="outline" className="text-xs">
                          {match.keyword}
                        </Badge>
                        <Badge
                          variant={match.status === 'new' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {match.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {truncateText(match.content, 150)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(match.post_timestamp).toLocaleString()}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" asChild className="flex-shrink-0">
                      <a
                        href={match.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">No matches found yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add keywords and click &quot;Search Now&quot; to find posts
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {matches.length > 0 && (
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
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={matches.length < limit}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Match Detail Dialog */}
      <Dialog open={!!selectedMatch} onOpenChange={() => setSelectedMatch(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Post Details</DialogTitle>
            <DialogDescription>
              Found via keyword: {selectedMatch?.keyword}
            </DialogDescription>
          </DialogHeader>
          {selectedMatch && (
            <div className="space-y-4 py-4">
              <div>
                <p className="text-sm font-medium mb-1">Author</p>
                <p className="text-sm text-muted-foreground">@{selectedMatch.author.username}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Content</p>
                <p className="text-sm p-3 rounded-lg bg-muted/30">{selectedMatch.content}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Posted</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(selectedMatch.post_timestamp).toLocaleString()}
                </p>
              </div>
              <Button asChild className="w-full">
                <a href={selectedMatch.permalink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on Threads
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
