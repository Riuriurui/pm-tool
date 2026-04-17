import { Issue } from '@/data/types';
import { IssueRow } from './IssueRow';
import { Badge } from '@/components/ui/badge';

interface ListViewProps {
  issues: Issue[];
  onIssueClick: (issue: Issue) => void;
}

export function ListView({ issues, onIssueClick }: ListViewProps) {
  return (
    <div className="flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border/50 bg-muted/30">
        <div className="w-6 ml-2" /> {/* Checkbox space */}
        <div className="w-5 flex-shrink-0" /> {/* Priority space */}
        <span className="flex-shrink-0 w-20 text-xs font-medium text-muted-foreground">
          ID
        </span>
        <span className="flex-shrink-0 w-24 text-xs font-medium text-muted-foreground">
          Status
        </span>
        <span className="flex-1 text-xs font-medium text-muted-foreground">
          Title
        </span>
        <span className="flex-shrink-0 w-24 text-xs font-medium text-muted-foreground hidden md:block">
          Labels
        </span>
        <span className="flex-shrink-0 w-24 text-xs font-medium text-muted-foreground">
          Assignee
        </span>
        <span className="flex-shrink-0 w-20 text-xs font-medium text-muted-foreground">
          Due Date
        </span>
        <span className="flex-shrink-0 w-12 text-xs font-medium text-muted-foreground">
          Est.
        </span>
        <div className="w-8" /> {/* Actions space */}
      </div>

      {/* Rows */}
      <div className="overflow-y-auto h-[calc(100vh-180px)]">
        {issues.map((issue) => (
          <IssueRow
            key={issue.id}
            issue={issue}
            onClick={() => onIssueClick(issue)}
          />
        ))}
        {issues.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-lg font-medium mb-1">No issues found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or create a new issue
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
