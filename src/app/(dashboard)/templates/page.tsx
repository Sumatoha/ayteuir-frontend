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
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, FileText } from 'lucide-react';
import type { Template, MentionType } from '@/types';

const mentionTypes: { value: MentionType; label: string; color: string }[] = [
  { value: 'complaint', label: 'Complaint', color: 'bg-red-500' },
  { value: 'positive', label: 'Positive', color: 'bg-green-500' },
  { value: 'question', label: 'Question', color: 'bg-blue-500' },
  { value: 'neutral', label: 'Neutral', color: 'bg-gray-500' },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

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
      toast.success('Template deleted');
      loadTemplates();
    } else {
      toast.error('Failed to delete template');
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
        toast.success('Template updated');
        loadTemplates();
        setIsDialogOpen(false);
      } else {
        toast.error('Failed to update template');
      }
    } else {
      const response = await api.createTemplate(data);
      if (response.success) {
        toast.success('Template created');
        loadTemplates();
        setIsDialogOpen(false);
      } else {
        toast.error('Failed to create template');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Templates</h1>
          <p className="text-muted-foreground mt-1">
            Create response templates for different types of mentions
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreate} className="rounded-full">
              <Plus className="w-4 h-4 mr-2" />
              New Template
            </Button>
          </DialogTrigger>
          <TemplateDialog
            template={editingTemplate}
            onSave={handleSave}
            onClose={() => setIsDialogOpen(false)}
          />
        </Dialog>
      </div>

      {/* Templates grid */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-1/3" />
                <div className="h-4 bg-muted rounded w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="h-20 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : templates.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No templates yet</h3>
            <p className="text-muted-foreground text-center mb-6 max-w-md">
              Create templates to automatically respond to different types of mentions.
              Use variables like {"{{.Username}}"} for dynamic content.
            </p>
            <Button onClick={handleCreate} className="rounded-full">
              <Plus className="w-4 h-4 mr-2" />
              Create your first template
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Variables help */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Template Variables</CardTitle>
          <CardDescription>Use these variables in your templates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            <VariableItem name="{{.Username}}" description="Author's username" />
            <VariableItem name="{{.DisplayName}}" description="Author's display name" />
            <VariableItem name="{{.Content}}" description="Original mention content" />
            <VariableItem name="{{.MentionType}}" description="Type of mention" />
            <VariableItem name="{{.Sentiment}}" description="Sentiment score" />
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
}: {
  template: Template;
  onEdit: (t: Template) => void;
  onDelete: (id: string) => void;
}) {
  const typeConfig = mentionTypes.find((t) => t.value === template.mention_type);

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${typeConfig?.color || 'bg-gray-500'}`} />
            <CardTitle className="text-lg">{template.name}</CardTitle>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" onClick={() => onEdit(template)}>
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive hover:text-destructive"
              onClick={() => onDelete(template.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{typeConfig?.label}</Badge>
          <Badge variant={template.is_active ? 'default' : 'secondary'}>
            {template.is_active ? 'Active' : 'Inactive'}
          </Badge>
          <Badge variant="outline">Priority: {template.priority}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 font-mono bg-muted/30 p-3 rounded-lg">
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
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSaving(true);
    await onSave({ name, mention_type: mentionType, content, is_active: isActive, priority });
    setIsSaving(false);
  };

  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{template ? 'Edit Template' : 'New Template'}</DialogTitle>
        <DialogDescription>
          {template
            ? 'Update your response template'
            : 'Create a new response template for mentions'}
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            placeholder="e.g., Complaint Response"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Mention Type</Label>
          <Select value={mentionType} onValueChange={(v) => setMentionType(v as MentionType)}>
            <SelectTrigger>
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
          <Label htmlFor="content">Response Template</Label>
          <Textarea
            id="content"
            placeholder="Hi @{{.Username}}, thank you for reaching out..."
            className="min-h-[120px] font-mono text-sm"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Label htmlFor="priority">Priority (lower = higher)</Label>
            <Input
              id="priority"
              type="number"
              min={1}
              max={100}
              className="w-24"
              value={priority}
              onChange={(e) => setPriority(Number(e.target.value))}
            />
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="active">Active</Label>
            <Switch id="active" checked={isActive} onCheckedChange={setIsActive} />
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={isSaving}>
          {isSaving ? 'Saving...' : template ? 'Update' : 'Create'}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

function VariableItem({ name, description }: { name: string; description: string }) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
      <code className="text-sm text-primary">{name}</code>
      <span className="text-sm text-muted-foreground">{description}</span>
    </div>
  );
}
