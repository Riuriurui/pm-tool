import { Issue } from '@/data/types';
import { statusConfig, priorityConfig, labels } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, MessageSquare, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IssueCardProps {
  issue: Issue;
  onClick?: () => void;
}

export function IssueCard({ issue, onClick }: IssueCardProps) {
  const status = statusConfig[issue.status];
  const priority = priorityConfig[issue.priority];

  const issueLabels = issue.labels.map(l => 
    labels.find(lbl => lbl.id === l.id) || l
  );

  return (
    <Card
      className="p-3 cursor-pointer hover:shadow-md transition-shadow bg-card border-border/50 group"
      onClick={onClick}
    >
      <div className="space-y-2">
        {/* Labels */}
        {issueLabels.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {issueLabels.slice(0, 3).map((label) => (
              <Badge
                key={label.id}
                variant="outline"
                className="text-[10px] px-1.5 py-0 h-4 border-0"
                style={{
                  backgroundColor: `${label.color}20`,
                  color: label.color,
                }}
              >
                {label.name}
              </Badge>
            ))}
            {issueLabels.length > 3 && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">
                +{issueLabels.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Title */}
        <div className="flex items-start gap-2">
          <span
            className="mt-0.5 flex-shrink-0 text-sm"
            style={{ color: priority.color }}
          >
            {priority.icon}
          </span>
          <h3 className="text-sm font-medium leading-snug group-hover:text-primary transition-colors">
            {issue.title}
          </h3>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">
              {issue.identifier}
            </span>
            {issue.dueDate && (
              <span className="text-xs text-muted-foreground">
                {new Date(issue.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {issue.assignee && (
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-[10px] bg-muted">
                  {issue.assignee.initials}
                </AvatarFallback>
              </Avatar>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Move to...</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </Card>
  );
}
