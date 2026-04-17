import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { projects, labels } from '@/data/mockData';
import { IssueStatus } from '@/data/types';
import { 
  Search, 
  Filter, 
  Plus, 
  LayoutGrid, 
  List, 
  SlidersHorizontal,
  X
} from 'lucide-react';

interface HeaderProps {
  selectedProjectId: string | null;
  view: 'board' | 'list';
  onViewChange: (view: 'board' | 'list') => void;
  statusFilter: IssueStatus | 'all';
  onStatusFilterChange: (status: IssueStatus | 'all') => void;
  priorityFilter: string | 'all';
  onPriorityFilterChange: (priority: string | 'all') => void;
  labelFilter: string | 'all';
  onLabelFilterChange: (label: string | 'all') => void;
  assigneeFilter: string | 'all';
  onAssigneeFilterChange: (assignee: string | 'all') => void;
}

export function Header({
  selectedProjectId,
  view,
  onViewChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  labelFilter,
  onLabelFilterChange,
  assigneeFilter,
  onAssigneeFilterChange,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const currentProject = projects.find(p => p.id === selectedProjectId);

  const hasActiveFilters = 
    statusFilter !== 'all' || 
    priorityFilter !== 'all' || 
    labelFilter !== 'all' || 
    assigneeFilter !== 'all';

  const clearAllFilters = () => {
    onStatusFilterChange('all');
    onPriorityFilterChange('all');
    onLabelFilterChange('all');
    onAssigneeFilterChange('all');
  };

  return (
    <div className="flex h-14 items-center justify-between border-b bg-card px-4">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            {currentProject ? (
              <>
                <span>{currentProject.icon}</span>
                {currentProject.name}
              </>
            ) : (
              'All Projects'
            )}
          </h1>
          <p className="text-xs text-muted-foreground">
            {selectedProjectId ? currentProject?.identifier : 'PRO'} • All time
          </p>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search issues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-muted/50"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6"
              onClick={() => setSearchQuery('')}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Filters */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  !
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="p-2">
              <p className="text-xs font-medium text-muted-foreground mb-2">Status</p>
              <div className="flex flex-wrap gap-1">
                {(['all', 'backlog', 'todo', 'in_progress', 'in_review', 'done'] as const).map((status) => (
                  <Badge
                    key={status}
                    variant={statusFilter === status ? "default" : "outline"}
                    className="cursor-pointer text-xs"
                    onClick={() => onStatusFilterChange(status)}
                  >
                    {status === 'all' ? 'All' : status.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="h-px bg-border" />
            <div className="p-2">
              <p className="text-xs font-medium text-muted-foreground mb-2">Priority</p>
              <div className="flex flex-wrap gap-1">
                {(['all', 'urgent', 'high', 'medium', 'low'] as const).map((priority) => (
                  <Badge
                    key={priority}
                    variant={priorityFilter === priority ? "default" : "outline"}
                    className="cursor-pointer text-xs"
                    onClick={() => onPriorityFilterChange(priority)}
                  >
                    {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="h-px bg-border" />
            <div className="p-2">
              <p className="text-xs font-medium text-muted-foreground mb-2">Labels</p>
              <div className="flex flex-wrap gap-1">
                <Badge
                  variant={labelFilter === 'all' ? "default" : "outline"}
                  className="cursor-pointer text-xs"
                  onClick={() => onLabelFilterChange('all')}
                >
                  All
                </Badge>
                {labels.slice(0, 6).map((label) => (
                  <Badge
                    key={label.id}
                    variant={labelFilter === label.id ? "default" : "outline"}
                    className="cursor-pointer text-xs"
                    onClick={() => onLabelFilterChange(label.id)}
                    style={{
                      borderColor: label.color,
                      color: labelFilter === label.id ? undefined : label.color,
                    }}
                  >
                    {label.name}
                  </Badge>
                ))}
              </div>
            </div>
            {hasActiveFilters && (
              <>
                <div className="h-px bg-border" />
                <div className="p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-xs"
                    onClick={clearAllFilters}
                  >
                    Clear all filters
                  </Button>
                </div>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* View Toggle */}
        <Tabs value={view} onValueChange={(v) => onViewChange(v as 'board' | 'list')}>
          <TabsList className="h-9">
            <TabsTrigger value="board" className="h-8 px-2">
              <LayoutGrid className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="list" className="h-8 px-2">
              <List className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* New Issue */}
        <Button size="sm" className="h-9 gap-2">
          <Plus className="h-4 w-4" />
          New Issue
        </Button>
      </div>
    </div>
  );
}
