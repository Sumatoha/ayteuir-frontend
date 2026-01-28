'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { api } from '@/lib/api';
import { useTranslation } from '@/lib/i18n';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, FileText } from 'lucide-react';
import type { Template, MentionType } from '@/types';

export default function TemplatesPage() {
  const t = useTranslation();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

  const mentionTypes: { value: MentionType; label: string; color: string }[] = [
    { value: 'complaint', label: t.templates.types.complaint, color: 'bg-red-500' },
    { value: 'positive', label: t.templates.types.positive, color: 'bg-green-500' },
    { value: 'question', label: t.templates.types.question, color: 'bg-blue-500' },
    { value: 'neutral', label: t.templates.types.neutral, color: 'bg-gray-500' },
  ];

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    setIsLoading(true);
    const response = await api.getTemplates();
    if (response.success && response.data) {
      setTemplates(response.data);
    }
    setIsLoading(false);
  };

  const handleCreate = () => {
    setEditingTemplate(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (template: Template) => {
    setEditingTemplate(template);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const response = await api.deleteTemplate(id);
    if (response.success) {
      toast.success(t.templates.messages.deleted);
      loadTemplates();
    } else {
      toast.error(t.templates.messages.deleteError);
    }
  };

  const handleSave = async (data: {
    name: string;
    mention_type: MentionType;
    content: string;
    is_active: boolean;
    priority: number;
  }) => {
    if (editingTemplate) {
      const response = await api.updateTemplate(editingTemplate.id, data);
      if (response.success) {
        toast.success(t.templates.messages.updated);
        loadTemplates();
        setIsDialogOpen(false);
      } else {
        toast.error(t.templates.messages.updateError);
      }
    } else {
      const response = await api.createTemplate(data);
      if (response.success) {
        toast.success(t.templates.messages.created);
        loadTemplates();
        setIsDialogOpen(false);
      } else {
        toast.error(t.templates.messages.createError);
      }
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.templates.title}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            {t.templates.subtitle}
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreate} className="rounded-full w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              {t.templates.newTemplate}
            </Button>
          </DialogTrigger>
          <TemplateDialog
            template={editingTemplate}
            onSave={handleSave}
            onClose={() => setIsDialogOpen(false)}
            t={t}
            mentionTypes={mentionTypes}
          />
        </Dialog>
      </div>

      {/* Templates grid */}
      {isLoading ? (
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="p-4 sm:p-6">
                <div className="h-5 sm:h-6 bg-muted rounded w-1/3" />
                <div className="h-4 bg-muted rounded w-1/2 mt-2" />
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                <div className="h-16 sm:h-20 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : templates.length > 0 ? (
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onEdit={handleEdit}
              onDelete={handleDelete}
              t={t}
              mentionTypes={mentionTypes}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-10 sm:py-16 px-4">
            <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground/50 mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-semibold mb-2">{t.templates.noTemplates}</h3>
            <p className="text-sm sm:text-base text-muted-foreground text-center mb-4 sm:mb-6 max-w-md">
              {t.templates.noTemplatesDesc}
            </p>
            <Button onClick={handleCreate} className="rounded-full w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              {t.templates.createFirst}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Variables help */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-base sm:text-lg">{t.templates.variables.title}</CardTitle>
          <CardDescription className="text-xs sm:text-sm">{t.templates.variables.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <VariableItem name="{{.Username}}" description={t.templates.variables.username} />
            <VariableItem name="{{.DisplayName}}" description={t.templates.variables.displayName} />
            <VariableItem name="{{.Content}}" description={t.templates.variables.content} />
            <VariableItem name="{{.MentionType}}" description={t.templates.variables.mentionType} />
            <VariableItem name="{{.Sentiment}}" description={t.templates.variables.sentiment} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TemplateCard({
  template,
  onEdit,
  onDelete,
  t,
  mentionTypes,
}: {
  template: Template;
  onEdit: (t: Template) => void;
  onDelete: (id: string) => void;
  t: ReturnType<typeof useTranslation>;
  mentionTypes: { value: MentionType; label: string; color: string }[];
}) {
  const typeConfig = mentionTypes.find((mt) => mt.value === template.mention_type);

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${typeConfig?.color || 'bg-gray-500'}`} />
            <CardTitle className="text-base sm:text-lg truncate">{template.name}</CardTitle>
          </div>
          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(template)}>
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(template.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-2">
          <Badge variant="outline" className="text-[10px] sm:text-xs">{typeConfig?.label}</Badge>
          <Badge variant={template.is_active ? 'default' : 'secondary'} className="text-[10px] sm:text-xs">
            {template.is_active ? t.common.active : t.common.inactive}
          </Badge>
          <Badge variant="outline" className="text-[10px] sm:text-xs">{t.templates.form.priority}: {template.priority}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 pt-2 sm:pt-0">
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 font-mono bg-muted/30 p-2 sm:p-3 rounded-lg">
          {template.content}
        </p>
      </CardContent>
    </Card>
  );
}

function TemplateDialog({
  template,
  onSave,
  onClose,
  t,
  mentionTypes,
}: {
  template: Template | null;
  onSave: (data: {
    name: string;
    mention_type: MentionType;
    content: string;
    is_active: boolean;
    priority: number;
  }) => void;
  onClose: () => void;
  t: ReturnType<typeof useTranslation>;
  mentionTypes: { value: MentionType; label: string; color: string }[];
}) {
  const [name, setName] = useState(template?.name || '');
  const [mentionType, setMentionType] = useState<MentionType>(template?.mention_type || 'neutral');
  const [content, setContent] = useState(template?.content || '');
  const [isActive, setIsActive] = useState(template?.is_active ?? true);
  const [priority, setPriority] = useState(template?.priority || 10);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (template) {
      setName(template.name);
      setMentionType(template.mention_type);
      setContent(template.content);
      setIsActive(template.is_active);
      setPriority(template.priority);
    } else {
      setName('');
      setMentionType('neutral');
      setContent('');
      setIsActive(true);
      setPriority(10);
    }
  }, [template]);

  const handleSubmit = async () => {
    if (!name || !content) {
      toast.error(t.common.error);
      return;
    }
    setIsSaving(true);
    await onSave({ name, mention_type: mentionType, content, is_active: isActive, priority });
    setIsSaving(false);
  };

  return (
    <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-lg sm:text-xl">{template ? t.templates.editTemplate : t.templates.newTemplate}</DialogTitle>
        <DialogDescription className="text-sm">
          {template
            ? t.templates.editTemplate
            : t.templates.subtitle}
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-4 py-2 sm:py-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm">{t.templates.form.name}</Label>
          <Input
            id="name"
            placeholder={t.templates.form.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type" className="text-sm">{t.templates.form.type}</Label>
          <Select value={mentionType} onValueChange={(v) => setMentionType(v as MentionType)}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mentionTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${type.color}`} />
                    {type.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="content" className="text-sm">{t.templates.form.content}</Label>
          <Textarea
            id="content"
            placeholder={t.templates.form.contentPlaceholder}
            className="min-h-[100px] sm:min-h-[120px] font-mono text-sm"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Label htmlFor="priority" className="text-sm">{t.templates.form.priority}</Label>
            <Input
              id="priority"
              type="number"
              min={1}
              max={100}
              className="w-full sm:w-24 h-10"
              value={priority}
              onChange={(e) => setPriority(Number(e.target.value))}
            />
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2">
            <Label htmlFor="active" className="text-sm">{t.templates.form.active}</Label>
            <Switch id="active" checked={isActive} onCheckedChange={setIsActive} />
          </div>
        </div>
      </div>
      <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
        <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
          {t.common.cancel}
        </Button>
        <Button onClick={handleSubmit} disabled={isSaving} className="w-full sm:w-auto">
          {isSaving ? t.common.loading : template ? t.common.update : t.common.create}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

function VariableItem({ name, description }: { name: string; description: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 p-2 sm:p-2.5 rounded-lg bg-muted/30">
      <code className="text-xs sm:text-sm text-primary font-medium">{name}</code>
      <span className="text-xs sm:text-sm text-muted-foreground">{description}</span>
    </div>
  );
}
