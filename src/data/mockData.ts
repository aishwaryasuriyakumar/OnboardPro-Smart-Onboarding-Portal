export type UserRole = 'employee' | 'hr' | 'manager' | 'it';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  joinDate: string;
  phone: string;
  position: string;
}

export interface OnboardingTask {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  dueDate: string;
  assignedTo?: string;
  category: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  joinDate: string;
  progress: number;
  status: 'completed' | 'in-progress' | 'pending';
}

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex.johnson@company.com',
  role: 'employee',
  avatar: 'AJ',
  department: 'Engineering',
  joinDate: '2026-02-01',
  phone: '+1 (555) 123-4567',
  position: 'Software Engineer',
};

export const mockTasks: OnboardingTask[] = [
  { id: '1', title: 'Complete personal information form', status: 'completed', dueDate: '2026-02-05', category: 'Documentation' },
  { id: '2', title: 'Upload ID and tax documents', status: 'completed', dueDate: '2026-02-06', category: 'Documentation' },
  { id: '3', title: 'Review company policies', status: 'in-progress', dueDate: '2026-02-10', category: 'Training' },
  { id: '4', title: 'Complete security training', status: 'in-progress', dueDate: '2026-02-12', category: 'Training' },
  { id: '5', title: 'Set up development environment', status: 'pending', dueDate: '2026-02-14', category: 'IT Setup' },
  { id: '6', title: 'Meet with team lead', status: 'pending', dueDate: '2026-02-15', category: 'Meetings' },
  { id: '7', title: 'Complete benefits enrollment', status: 'pending', dueDate: '2026-02-18', category: 'HR' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Document Approved', message: 'Your ID documents have been verified and approved.', time: '10 min ago', read: false, type: 'success' },
  { id: '2', title: 'New Task Assigned', message: 'Complete security training by Feb 12.', time: '1 hour ago', read: false, type: 'info' },
  { id: '3', title: 'Deadline Reminder', message: 'Company policy review is due in 2 days.', time: '3 hours ago', read: true, type: 'warning' },
  { id: '4', title: 'Welcome!', message: 'Welcome to the team! Check your onboarding checklist.', time: '1 day ago', read: true, type: 'info' },
  { id: '5', title: 'IT Setup Ready', message: 'Your laptop and credentials are ready for pickup.', time: '2 days ago', read: true, type: 'success' },
];

export const mockEmployees: Employee[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.johnson@company.com', department: 'Engineering', position: 'Software Engineer', joinDate: '2026-02-01', progress: 40, status: 'in-progress' },
  { id: '2', name: 'Sarah Chen', email: 'sarah.chen@company.com', department: 'Design', position: 'UI Designer', joinDate: '2026-02-03', progress: 75, status: 'in-progress' },
  { id: '3', name: 'Michael Brown', email: 'michael.b@company.com', department: 'Marketing', position: 'Content Strategist', joinDate: '2026-01-20', progress: 100, status: 'completed' },
  { id: '4', name: 'Emily Davis', email: 'emily.d@company.com', department: 'Engineering', position: 'Backend Developer', joinDate: '2026-02-10', progress: 15, status: 'pending' },
  { id: '5', name: 'James Wilson', email: 'james.w@company.com', department: 'Sales', position: 'Account Executive', joinDate: '2026-02-08', progress: 55, status: 'in-progress' },
  { id: '6', name: 'Lisa Park', email: 'lisa.p@company.com', department: 'HR', position: 'HR Coordinator', joinDate: '2026-01-15', progress: 100, status: 'completed' },
];

export const mockAssets = [
  { id: '1', employee: 'Alex Johnson', asset: 'MacBook Pro 16"', type: 'Laptop', status: 'assigned' as const },
  { id: '2', employee: 'Alex Johnson', asset: 'alex.johnson@company.com', type: 'Email ID', status: 'assigned' as const },
  { id: '3', employee: 'Alex Johnson', asset: 'Slack, Jira, GitHub', type: 'Software Access', status: 'pending' as const },
  { id: '4', employee: 'Sarah Chen', asset: 'MacBook Pro 14"', type: 'Laptop', status: 'assigned' as const },
  { id: '5', employee: 'Sarah Chen', asset: 'Figma, Slack', type: 'Software Access', status: 'assigned' as const },
  { id: '6', employee: 'Emily Davis', asset: 'MacBook Pro 16"', type: 'Laptop', status: 'pending' as const },
  { id: '7', employee: 'Emily Davis', asset: 'emily.d@company.com', type: 'Email ID', status: 'pending' as const },
  { id: '8', employee: 'James Wilson', asset: 'Dell XPS 15', type: 'Laptop', status: 'assigned' as const },
];

export const roleLabels: Record<UserRole, string> = {
  employee: 'New Employee',
  hr: 'HR Admin',
  manager: 'Manager',
  it: 'IT / Admin',
};
