import { Issue, IssueStatus } from '@/data/types';
import { statusConfig } from '@/data/mockData';
import { IssueCard } from './IssueCard';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface BoardViewProps {
  issues: Issue[];
  onIssueClick: (issue: Issue) => void;
}

const columns: { status: IssueStatus; label: string }[] = [
  { status: 'backlog', label: 'Backlog' },
  { status: 'todo', label: 'To Do' },
  { status: 'in_progress', label: 'In Progress' },
  { status: 'in_review', label: 'In Review' },
  { status: 'done', label: 'Done' },
];

export function BoardView({ issues, onIssueClick }: BoardViewProps) {
  const getIssuesByStatus = (status: IssueStatus) =>
    issues.filter((issue) => issue.status === status);

  return (
    <div className="flex gap-4 h-full p-4 overflow-x-auto">
      {columns.map((column) => {
        const columnIssues = getIssuesByStatus(column.status);
        const status = statusConfig[column.status];

        return (
          <div
            key={column.status}
            className="flex-shrink-0 w-72 flex flex-col bg-muted/30 rounded-lg"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between p-3 border-b border-border/50">
              <div className="flex items-center gap-2">
                <span
                  className="status-dot"
                  style={{ backgroundColor: status.color }}
                />
                <h3 className="font-medium text-sm">{status.label}</h3>
                <Badge
                  variant="secondary"
                  className="h-5 px-1.5 text-xs"
                >
                  {columnIssues.length}
                </Badge>
              </div>
            </div>

            {/* Column Content */}
            <ScrollArea className="flex-1">
              <div className="p-2 space-y-2">
                {columnIssues.map((issue) => (
                  <IssueCard
                    key={issue.id}
                    issue={issue}
                    onClick={() => onIssueClick(issue)}
                  />
                ))}
                {columnIssues.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <p className="text-sm text-muted-foreground">
                      No issues
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        );
      })}
    </div>
  );
}
