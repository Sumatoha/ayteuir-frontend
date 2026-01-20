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
import { toast } from 'sonner';
import { Save, Trash2, X, Plus, AlertTriangle } from 'lucide-react';
import type { UserSettings } from '@/types';

export default function SettingsPage() {
  const { user, setUser, logout } = useAuthStore();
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
      toast.success('Settings saved');
    } else {
      toast.error('Failed to save settings');
    }
    setIsSaving(false);
  };

  const addKeyword = () => {
    if (!settings || !newKeyword.trim()) return;
    if (settings.ignore_keywords.includes(newKeyword.trim())) {
      toast.error('Keyword already exists');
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
      toast.success('Account deleted');
      await logout();
      window.location.href = '/';
    } else {
      toast.error('Failed to delete account');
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure your auto-reply preferences
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="rounded-full">
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {/* Account */}
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your Threads account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {user?.profile_picture_url ? (
                <img
                  src={user.profile_picture_url}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl">{user?.username?.[0]?.toUpperCase()}</span>
              )}
            </div>
            <div>
              <p className="font-semibold text-lg">{user?.display_name}</p>
              <p className="text-muted-foreground">@{user?.username}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reply Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Reply Settings</CardTitle>
          <CardDescription>Configure how auto-replies work</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="delay">Reply Delay (seconds)</Label>
            <p className="text-sm text-muted-foreground">
              Wait this long before sending an auto-reply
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
              className="w-32"
            />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="limit">Max Replies per Hour</Label>
            <p className="text-sm text-muted-foreground">
              Rate limit to avoid spam and API limits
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
              className="w-32"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Ignore Verified Accounts</Label>
              <p className="text-sm text-muted-foreground">
                Don&apos;t auto-reply to verified accounts
              </p>
            </div>
            <Switch
              checked={settings.ignore_verified_accounts}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, ignore_verified_accounts: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Ignore Keywords */}
      <Card>
        <CardHeader>
          <CardTitle>Ignore Keywords</CardTitle>
          <CardDescription>
            Skip auto-replies for mentions containing these words
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add keyword..."
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
            />
            <Button onClick={addKeyword} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {settings.ignore_keywords.length > 0 ? (
              settings.ignore_keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="gap-1 pr-1">
                  {keyword}
                  <button
                    onClick={() => removeKeyword(keyword)}
                    className="ml-1 hover:bg-muted rounded p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No keywords added yet</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible actions that affect your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="rounded-full">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your
                  account and remove all your data including templates and mention
                  history.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteAccount}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete Account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
