import { useState } from 'react';
import { Issue, IssueStatus, IssuePriority } from '@/data/types';
import { statusConfig, priorityConfig, labels, users } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  X,
  MessageSquare,
  Paperclip,
  MoreHorizontal,
  Calendar,
  User,
  Tag,
  Flag,
  Link2,
  Trash2,
  Edit,
  Copy,
  Move,
} from 'lucide-react';

interface IssueDetailProps {
  issue: Issue | null;
  open: boolean;
  onClose: () => void;
  onStatusChange: (issueId: string, status: IssueStatus) => void;
  onPriorityChange: (issueId: string, priority: IssuePriority) => void;
}

export function IssueDetail({
  issue,
  open,
  onClose,
  onStatusChange,
  onPriorityChange,
}: IssueDetailProps) {
  if (!issue) return null;

  const status = statusConfig[issue.status];
  const priority = priorityConfig[issue.priority];
  const issueLabels = issue.labels.map(l => 
    labels.find(lbl => lbl.id === l.id) || l
  );

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl max-h-[85vh] p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{issue.identifier}: {issue.title}</DialogTitle>
        </DialogHeader>

        <div className="flex h-full">
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between p-6 pb-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-mono text-muted-foreground">
                    {issue.identifier}
                  </span>
                  <Badge variant="outline" className="gap-1.5">
                    <span
                      className="status-dot"
                      style={{ backgroundColor: status.color }}
                    />
                    {status.label}
                  </Badge>
                </div>
                <h2 className="text-xl font-semibold leading-tight">
                  {issue.title}
                </h2>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <Separator />

            {/* Tabs */}
            <Tabs defaultValue="comments" className="flex-1 flex flex-col overflow-hidden">
              <TabsList className="w-full justify-start rounded-none border-b px-6 h-12 bg-transparent">
                <TabsTrigger value="comments" className="data-[state=active]:bg-transparent">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Comments
                </TabsTrigger>
                <TabsTrigger value="activity" className="data-[state=active]:bg-transparent">
                  Activity
                </TabsTrigger>
                <TabsTrigger value="attachments" className="data-[state=active]:bg-transparent">
                  <Paperclip className="h-4 w-4 mr-2" />
                  Attachments
                </TabsTrigger>
              </TabsList>

              <ScrollArea className="flex-1">
                <TabsContent value="comments" className="m-0 p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">PH</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="mb-4">
                        <div className="bg-muted/50 rounded-lg p-4">
                          <p className="text-sm text-muted-foreground">
                            No comments yet. Start the conversation.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">PH</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <textarea
                            placeholder="Add a comment..."
                            className="w-full min-h-[80px] rounded-lg border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          />
                          <div className="flex justify-end mt-2">
                            <Button size="sm">Comment</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="m-0 p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">PH</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Philipp</span>
                          <span className="text-xs text-muted-foreground">
                            created this issue
                          </span>
                          <span className="text-xs text-muted-foreground">
                            • {new Date(issue.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-4 text-sm">
                          {issue.description || 'No description provided.'}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="attachments" className="m-0 p-6">
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Paperclip className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-sm text-muted-foreground">
                      No attachments yet
                    </p>
                    <Button variant="outline" size="sm" className="mt-4">
                      Upload files
                    </Button>
                  </div>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="w-72 border-l bg-muted/30 overflow-y-auto">
            <div className="p-4 space-y-4">
              {/* Status */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  Status
                </label>
                <Select
                  value={issue.status}
                  onValueChange={(v) => onStatusChange(issue.id, v as IssueStatus)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center gap-2">
                          <span
                            className="status-dot"
                            style={{ backgroundColor: config.color }}
                          />
                          {config.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Priority */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  Priority
                </label>
                <Select
                  value={issue.priority}
                  onValueChange={(v) => onPriorityChange(issue.id, v as IssuePriority)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(priorityConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center gap-2">
                          <span style={{ color: config.color }}>{config.icon}</span>
                          {config.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Assignee */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                  <User className="h-3 w-3" />
                  Assignee
                </label>
                {issue.assignee ? (
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-card">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-[10px]">
                        {issue.assignee.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{issue.assignee.name}</span>
                  </div>
                ) : (
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Unassigned
                  </Button>
                )}
              </div>

              {/* Labels */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                  <Tag className="h-3 w-3" />
                  Labels
                </label>
                <div className="flex flex-wrap gap-1">
                  {issueLabels.length > 0 ? (
                    issueLabels.map((label) => (
                      <Badge
                        key={label.id}
                        variant="outline"
                        className="text-xs"
                        style={{
                          backgroundColor: `${label.color}20`,
                          color: label.color,
                        }}
                      >
                        {label.name}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">None</span>
                  )}
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Due Date
                </label>
                {issue.dueDate ? (
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-card">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      {new Date(issue.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                ) : (
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    No due date
                  </Button>
                )}
              </div>

              {/* Estimate */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  Estimate
                </label>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-card">
                  <span className="text-sm">
                    {issue.estimate ? `${issue.estimate} points` : 'No estimate'}
                  </span>
                </div>
              </div>

              <Separator />

              {/* Actions */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <MoreHorizontal className="h-4 w-4 mr-2" />
                    Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Move className="h-4 w-4 mr-2" />
                    Move to...
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Metadata */}
              <div className="pt-4 border-t">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Created</span>
                    <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Updated</span>
                    <span>{new Date(issue.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
