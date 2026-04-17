export type IssueStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done' | 'canceled';
export type IssuePriority = 'urgent' | 'high' | 'medium' | 'low' | 'none';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  initials: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Issue {
  id: string;
  identifier: string;
  title: string;
  description?: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee?: User;
  labels: Label[];
  dueDate?: string;
  estimate?: number;
  createdAt: string;
  updatedAt: string;
  projectId: string;
}

export interface Project {
  id: string;
  name: string;
  identifier: string;
  description?: string;
  icon?: string;
  color?: string;
}

export interface Cycle {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
}
