export interface Task {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  assignee: {
    id: string
    name: string
    avatar: string
  }
  dueDate: string
  status: 'todo' | 'in-progress' | 'done'
}

export interface LeaderboardUser {
  id: string
  name: string
  avatar: string
  points: number
  tasksCompleted: number
  rank: number
}

export interface KPIData {
  totalTasks: number
  completedTasks: number
  activeProjects: number
  teamMembers: number
  revenue: number
  growth: number
}

export interface ChartData {
  date: string
  value: number
  label: string
}

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create modern and responsive landing page design',
    priority: 'high',
    assignee: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    dueDate: '2024-01-15',
    status: 'todo',
  },
  {
    id: '2',
    title: 'Implement authentication',
    description: 'Set up JWT-based authentication system',
    priority: 'high',
    assignee: {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    },
    dueDate: '2024-01-18',
    status: 'in-progress',
  },
  {
    id: '3',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints',
    priority: 'medium',
    assignee: {
      id: '3',
      name: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    },
    dueDate: '2024-01-20',
    status: 'todo',
  },
  {
    id: '4',
    title: 'Fix mobile responsive issues',
    description: 'Resolve layout problems on mobile devices',
    priority: 'medium',
    assignee: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    dueDate: '2024-01-16',
    status: 'in-progress',
  },
  {
    id: '5',
    title: 'Setup CI/CD pipeline',
    description: 'Configure automated deployment workflow',
    priority: 'high',
    assignee: {
      id: '4',
      name: 'David Lee',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    },
    dueDate: '2024-01-22',
    status: 'done',
  },
  {
    id: '6',
    title: 'Code review for PR #42',
    description: 'Review and approve pull request #42',
    priority: 'low',
    assignee: {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    },
    dueDate: '2024-01-14',
    status: 'done',
  },
]

export const mockLeaderboard: LeaderboardUser[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    points: 2450,
    tasksCompleted: 32,
    rank: 1,
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    points: 2180,
    tasksCompleted: 28,
    rank: 2,
  },
  {
    id: '3',
    name: 'Emma Wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    points: 1950,
    tasksCompleted: 25,
    rank: 3,
  },
  {
    id: '4',
    name: 'David Lee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    points: 1720,
    tasksCompleted: 22,
    rank: 4,
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    points: 1680,
    tasksCompleted: 21,
    rank: 5,
  },
]

export const mockKPIs: KPIData = {
  totalTasks: 156,
  completedTasks: 98,
  activeProjects: 12,
  teamMembers: 24,
  revenue: 125000,
  growth: 23.5,
}

export const mockChartData: ChartData[] = [
  { date: '2024-01-01', value: 120, label: 'Jan 1' },
  { date: '2024-01-02', value: 135, label: 'Jan 2' },
  { date: '2024-01-03', value: 148, label: 'Jan 3' },
  { date: '2024-01-04', value: 142, label: 'Jan 4' },
  { date: '2024-01-05', value: 165, label: 'Jan 5' },
  { date: '2024-01-06', value: 178, label: 'Jan 6' },
  { date: '2024-01-07', value: 192, label: 'Jan 7' },
  { date: '2024-01-08', value: 185, label: 'Jan 8' },
  { date: '2024-01-09', value: 210, label: 'Jan 9' },
  { date: '2024-01-10', value: 225, label: 'Jan 10' },
  { date: '2024-01-11', value: 238, label: 'Jan 11' },
  { date: '2024-01-12', value: 245, label: 'Jan 12' },
  { date: '2024-01-13', value: 260, label: 'Jan 13' },
  { date: '2024-01-14', value: 275, label: 'Jan 14' },
]

export const mockReferralData = {
  code: 'TEAMFLOW2024',
  referrals: 42,
  rewards: 840,
  status: 'active' as const,
}

