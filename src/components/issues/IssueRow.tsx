import { Issue } from '@/data/types';
import { statusConfig, priorityConfig, labels, users } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';

interface IssueRowProps {
  issue: Issue;
  onClick?: () => void;
}

export function IssueRow({ issue, onClick }: IssueRowProps) {
  const status = statusConfig[issue.status];
  const priority = priorityConfig[issue.priority];

  const issueLabels = issue.labels.map(l => 
    labels.find(lbl => lbl.id === l.id) || l
  );

  return (
    <div 
      className="flex items-center gap-4 px-4 py-2.5 hover:bg-muted/50 cursor-pointer border-b border-border/50 transition-colors group"
      onClick={onClick}
    >
      {/* Checkbox */}
      <Checkbox className="ml-2" />

      {/* Priority */}
      <span
        className="flex-shrink-0 w-5 text-center text-sm"
        style={{ color: priority.color }}
      >
        {priority.icon}
      </span>

      {/* Identifier */}
      <span className="flex-shrink-0 w-20 text-xs font-mono text-muted-foreground">
        {issue.identifier}
      </span>

      {/* Status */}
      <div className="flex-shrink-0">
        <Badge 
          variant="outline" 
          className="gap-1.5 text-xs"
        >
          <span 
            className="status-dot"
            style={{ backgroundColor: status.color }}
          />
          {status.label}
        </Badge>
      </div>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium truncate block group-hover:text-primary transition-colors">
          {issue.title}
        </span>
      </div>

      {/* Labels */}
      <div className="flex-shrink-0 hidden md:flex items-center gap-1">
        {issueLabels.slice(0, 2).map((label) => (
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
        {issueLabels.length > 2 && (
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">
            +{issueLabels.length - 2}
          </Badge>
        )}
      </div>

      {/* Assignee */}
      <div className="flex-shrink-0 w-24">
        {issue.assignee ? (
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-[10px] bg-muted">
                {issue.assignee.initials}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground hidden lg:block">
              {issue.assignee.name.split(' ')[0]}
            </span>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </div>

      {/* Due Date */}
      <div className="flex-shrink-0 w-20">
        {issue.dueDate ? (
          <span className="text-xs text-muted-foreground">
            {new Date(issue.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </div>

      {/* Estimate */}
      <div className="flex-shrink-0 w-12">
        {issue.estimate ? (
          <span className="text-xs text-muted-foreground">
            {issue.estimate}p
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </div>

      {/* Actions */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
          >
            <MoreHorizontal className="h-4 w-4" />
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
  );
}
