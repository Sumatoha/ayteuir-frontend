'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth';
import { useTranslation } from '@/lib/i18n';
import { toast } from 'sonner';
import { Save, Trash2, X, Plus, AlertTriangle } from 'lucide-react';
import type { UserSettings } from '@/types';

export default function SettingsPage() {
  const { user, setUser, logout } = useAuthStore();
  const t = useTranslation();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setIsLoading(true);
    const response = await api.getSettings();
    if (response.success && response.data) {
      setSettings(response.data.settings);
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!settings) return;
    setIsSaving(true);
    const response = await api.updateSettings(settings);
    if (response.success) {
      toast.success(t.settings.saved);
    } else {
      toast.error(t.settings.saveError);
    }
    setIsSaving(false);
  };

  const addKeyword = () => {
    if (!settings || !newKeyword.trim()) return;
    if (settings.ignore_keywords.includes(newKeyword.trim())) {
      toast.error(t.settings.ignoreKeywords.alreadyExists);
      return;
    }
    setSettings({
      ...settings,
      ignore_keywords: [...settings.ignore_keywords, newKeyword.trim()],
    });
    setNewKeyword('');
  };

  const removeKeyword = (keyword: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      ignore_keywords: settings.ignore_keywords.filter((k) => k !== keyword),
    });
  };

  const handleDeleteAccount = async () => {
    const response = await api.deleteAccount();
    if (response.success) {
      toast.success(t.settings.dangerZone.deleted);
      await logout();
      window.location.href = '/';
    } else {
      toast.error(t.settings.dangerZone.deleteError);
    }
  };

  if (isLoading || !settings) {
    return (
      <div className="space-y-8">
        <div className="h-8 bg-muted rounded w-48 animate-pulse" />
        <Card className="animate-pulse">
          <CardContent className="h-64" />
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.settings.title}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            {t.settings.subtitle}
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="rounded-full w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? t.settings.saving : t.settings.saveChanges}
        </Button>
      </div>

      {/* Account */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">{t.settings.account.title}</CardTitle>
          <CardDescription className="text-sm">{t.settings.account.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
              {user?.profile_picture_url ? (
                <img
                  src={user.profile_picture_url}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xl sm:text-2xl">{user?.username?.[0]?.toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-base sm:text-lg truncate">{user?.display_name}</p>
              <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reply Settings */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">{t.settings.replySettings.title}</CardTitle>
          <CardDescription className="text-sm">{t.settings.replySettings.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <Label htmlFor="delay" className="text-sm font-medium">{t.settings.replySettings.delay}</Label>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {t.settings.replySettings.delayDesc}
            </p>
            <Input
              id="delay"
              type="number"
              min={0}
              max={300}
              value={settings.reply_delay_seconds}
              onChange={(e) =>
                setSettings({ ...settings, reply_delay_seconds: Number(e.target.value) })
              }
              className="w-full sm:w-32 h-10"
            />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="limit" className="text-sm font-medium">{t.settings.replySettings.maxReplies}</Label>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {t.settings.replySettings.maxRepliesDesc}
            </p>
            <Input
              id="limit"
              type="number"
              min={1}
              max={100}
              value={settings.max_replies_per_hour}
              onChange={(e) =>
                setSettings({ ...settings, max_replies_per_hour: Number(e.target.value) })
              }
              className="w-full sm:w-32 h-10"
            />
          </div>

          <Separator />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <Label className="text-sm font-medium">{t.settings.replySettings.ignoreVerified}</Label>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {t.settings.replySettings.ignoreVerifiedDesc}
              </p>
            </div>
            <Switch
              checked={settings.ignore_verified_accounts}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, ignore_verified_accounts: checked })
              }
              className="self-start sm:self-auto"
            />
          </div>
        </CardContent>
      </Card>

      {/* Ignore Keywords */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">{t.settings.ignoreKeywords.title}</CardTitle>
          <CardDescription className="text-sm">
            {t.settings.ignoreKeywords.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder={t.settings.ignoreKeywords.addPlaceholder}
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
              className="h-10"
            />
            <Button onClick={addKeyword} variant="outline" size="icon" className="h-10 w-10 flex-shrink-0">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {settings.ignore_keywords.length > 0 ? (
              settings.ignore_keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="gap-1 pr-1 text-xs sm:text-sm">
                  <span className="truncate max-w-[120px] sm:max-w-[200px]">{keyword}</span>
                  <button
                    onClick={() => removeKeyword(keyword)}
                    className="ml-1 hover:bg-muted rounded p-0.5 flex-shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))
            ) : (
              <p className="text-xs sm:text-sm text-muted-foreground">{t.settings.ignoreKeywords.noKeywords}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-destructive flex items-center gap-2 text-lg sm:text-xl">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
            {t.settings.dangerZone.title}
          </CardTitle>
          <CardDescription className="text-sm">
            {t.settings.dangerZone.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="rounded-full w-full sm:w-auto">
                <Trash2 className="w-4 h-4 mr-2" />
                {t.settings.dangerZone.deleteAccount}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="max-w-[calc(100%-2rem)] sm:max-w-lg">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-lg sm:text-xl">{t.settings.dangerZone.deleteConfirmTitle}</AlertDialogTitle>
                <AlertDialogDescription className="text-sm">
                  {t.settings.dangerZone.deleteConfirmDesc}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
                <AlertDialogCancel className="w-full sm:w-auto">{t.common.cancel}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteAccount}
                  className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {t.settings.dangerZone.deleteAccount}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
