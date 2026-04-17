import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { issues, projects, users } from '@/data/mockData';
import { IssueStatus } from '@/data/types';

interface SidebarProps {
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  view: 'board' | 'list';
  onViewChange: (view: 'board' | 'list') => void;
}

const navItems = [
  { icon: '🏠', label: 'Home', href: '#' },
  { icon: '📋', label: 'My Issues', href: '#' },
  { icon: '📊', label: 'Cycles', href: '#' },
  { icon: '📈', label: 'Insights', href: '#' },
  { icon: '⚙️', label: 'Settings', href: '#' },
];

export function Sidebar({ selectedProjectId, onSelectProject, view, onViewChange }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIssues = selectedProjectId
    ? issues.filter(i => i.projectId === selectedProjectId)
    : issues;

  const statusCounts = {
    backlog: filteredIssues.filter(i => i.status === 'backlog').length,
    todo: filteredIssues.filter(i => i.status === 'todo').length,
    in_progress: filteredIssues.filter(i => i.status === 'in_progress').length,
    in_review: filteredIssues.filter(i => i.status === 'in_review').length,
    done: filteredIssues.filter(i => i.status === 'done').length,
  };

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card">
      {/* Logo */}
      <div className="flex h-14 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">PM</span>
          </div>
          <span className="font-semibold text-lg">pm-tool</span>
        </div>
      </div>

      {/* Search */}
      <div className="p-3">
        <Input
          placeholder="Search issues..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-9"
        />
      </div>

      {/* Navigation */}
      <div className="px-3 py-2">
        <div className="space-y-1">
          {navItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start gap-2 text-sm"
            >
              <span>{item.icon}</span>
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="h-px bg-border mx-3 my-2" />

      {/* Projects */}
      <div className="flex-1 overflow-y-auto px-3">
        <div className="flex items-center justify-between px-2 py-1.5">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Projects
          </span>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <span className="text-sm">+</span>
          </Button>
        </div>
        <div className="space-y-0.5">
          <Button
            variant={selectedProjectId === null ? "secondary" : "ghost"}
            className="w-full justify-start gap-2 h-9 text-sm"
            onClick={() => onSelectProject(null)}
          >
            <span className="text-base">🌐</span>
            <span className="truncate">All Projects</span>
            <span className="ml-auto text-xs text-muted-foreground">
              {issues.length}
            </span>
          </Button>
          {projects.map((project) => (
            <Button
              key={project.id}
              variant={selectedProjectId === project.id ? "secondary" : "ghost"}
              className="w-full justify-start gap-2 h-9 text-sm"
              onClick={() => onSelectProject(project.id)}
            >
              <span className="text-base">{project.icon}</span>
              <span className="truncate">{project.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {issues.filter(i => i.projectId === project.id).length}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Status Summary */}
      <div className="border-t p-3">
        <div className="rounded-lg bg-muted/50 p-3 space-y-2">
          <div className="text-xs font-medium text-muted-foreground mb-2">
            Active Issues
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="status-dot bg-gray-500" />
              <span className="text-muted-foreground">Backlog</span>
              <span className="ml-auto font-medium">{statusCounts.backlog}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="status-dot bg-gray-500" />
              <span className="text-muted-foreground">To Do</span>
              <span className="ml-auto font-medium">{statusCounts.todo}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="status-dot bg-blue-500" />
              <span className="text-muted-foreground">Progress</span>
              <span className="ml-auto font-medium">{statusCounts.in_progress}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="status-dot bg-violet-500" />
              <span className="text-muted-foreground">Review</span>
              <span className="ml-auto font-medium">{statusCounts.in_review}</span>
            </div>
            <div className="col-span-2 flex items-center gap-1.5">
              <span className="status-dot bg-emerald-500" />
              <span className="text-muted-foreground">Done</span>
              <span className="ml-auto font-medium">{statusCounts.done}</span>
            </div>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="border-t p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-2 h-auto py-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs">
                  PH
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start text-sm">
                <span className="font-medium">Philipp</span>
                <span className="text-xs text-muted-foreground">Product Manager</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuItem>Keyboard Shortcuts</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
