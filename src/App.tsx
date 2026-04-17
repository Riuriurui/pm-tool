import { useState, useMemo } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { BoardView } from '@/components/issues/BoardView';
import { ListView } from '@/components/issues/ListView';
import { IssueDetail } from '@/components/issues/IssueDetail';
import { TooltipProvider } from '@/components/ui/tooltip';
import { issues as initialIssues } from '@/data/mockData';
import { Issue, IssueStatus, IssuePriority } from '@/data/types';

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [view, setView] = useState<'board' | 'list'>('board');
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState<IssueStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<string | 'all'>('all');
  const [labelFilter, setLabelFilter] = useState<string | 'all'>('all');
  const [assigneeFilter, setAssigneeFilter] = useState<string | 'all'>('all');

  // Filter issues
  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      // Project filter
      if (selectedProjectId && issue.projectId !== selectedProjectId) {
        return false;
      }

      // Status filter
      if (statusFilter !== 'all' && issue.status !== statusFilter) {
        return false;
      }

      // Priority filter
      if (priorityFilter !== 'all' && issue.priority !== priorityFilter) {
        return false;
      }

      // Label filter
      if (labelFilter !== 'all' && !issue.labels.some((l) => l.id === labelFilter)) {
        return false;
      }

      // Assignee filter
      if (assigneeFilter !== 'all' && issue.assignee?.id !== assigneeFilter) {
        return false;
      }

      return true;
    });
  }, [issues, selectedProjectId, statusFilter, priorityFilter, labelFilter, assigneeFilter]);

  const handleIssueClick = (issue: Issue) => {
    setSelectedIssue(issue);
    setDetailOpen(true);
  };

  const handleStatusChange = (issueId: string, status: IssueStatus) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === issueId ? { ...issue, status, updatedAt: new Date().toISOString() } : issue
      )
    );
    if (selectedIssue?.id === issueId) {
      setSelectedIssue((prev) => prev ? { ...prev, status, updatedAt: new Date().toISOString() } : null);
    }
  };

  const handlePriorityChange = (issueId: string, priority: IssuePriority) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === issueId ? { ...issue, priority, updatedAt: new Date().toISOString() } : issue
      )
    );
    if (selectedIssue?.id === issueId) {
      setSelectedIssue((prev) => prev ? { ...prev, priority, updatedAt: new Date().toISOString() } : null);
    }
  };

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-background">
        {/* Sidebar */}
        <Sidebar
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          view={view}
          onViewChange={setView}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header
            selectedProjectId={selectedProjectId}
            view={view}
            onViewChange={setView}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            labelFilter={labelFilter}
            onLabelFilterChange={setLabelFilter}
            assigneeFilter={assigneeFilter}
            onAssigneeFilterChange={setAssigneeFilter}
          />

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            {view === 'board' ? (
              <BoardView issues={filteredIssues} onIssueClick={handleIssueClick} />
            ) : (
              <ListView issues={filteredIssues} onIssueClick={handleIssueClick} />
            )}
          </div>
        </div>

        {/* Issue Detail */}
        <IssueDetail
          issue={selectedIssue}
          open={detailOpen}
          onClose={() => setDetailOpen(false)}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
        />
      </div>
    </TooltipProvider>
  );
}

export default App;
