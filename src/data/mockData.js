export const projects = [
  { id: 1, name: 'BytesStack Platform', description: 'Core SaaS platform development', status: 'In Progress', progress: 68, priority: 'High', color: '#6c63ff', members: 5, tasks: 24, dueDate: '2025-08-15', tags: ['Frontend','Backend'] },
  { id: 2, name: 'Mobile App v2', description: 'Cross-platform mobile redesign', status: 'In Progress', progress: 42, priority: 'High', color: '#22d3ee', members: 4, tasks: 18, dueDate: '2025-09-01', tags: ['Mobile','UI/UX'] },
  { id: 3, name: 'AI Integration', description: 'OpenAI-powered feature suite', status: 'Planning', progress: 15, priority: 'Medium', color: '#a78bfa', members: 3, tasks: 12, dueDate: '2025-10-30', tags: ['AI','Research'] },
  { id: 4, name: 'Analytics Dashboard', description: 'Real-time reporting engine', status: 'Completed', progress: 100, priority: 'Low', color: '#4ade80', members: 2, tasks: 9, dueDate: '2025-06-20', tags: ['Data'] },
  { id: 5, name: 'API Gateway', description: 'Microservices orchestration layer', status: 'On Hold', progress: 30, priority: 'Medium', color: '#fb923c', members: 3, tasks: 15, dueDate: '2025-11-15', tags: ['Backend','DevOps'] },
  { id: 6, name: 'Design System', description: 'Shared component library', status: 'In Progress', progress: 55, priority: 'Medium', color: '#f87171', members: 2, tasks: 20, dueDate: '2025-07-28', tags: ['UI/UX'] },
]

export const kanbanColumns = {
  todo: {
    id: 'todo', title: 'To Do', color: '#6b7280',
    tasks: [
      { id: 't1', title: 'Design onboarding flow', priority: 'High', assignee: 'AJ', tag: 'UI/UX', dueDate: 'Jul 10' },
      { id: 't2', title: 'Write API documentation', priority: 'Medium', assignee: 'SM', tag: 'Docs', dueDate: 'Jul 14' },
      { id: 't3', title: 'Set up CI/CD pipeline', priority: 'Low', assignee: 'RK', tag: 'DevOps', dueDate: 'Jul 18' },
    ],
  },
  inprogress: {
    id: 'inprogress', title: 'In Progress', color: '#6c63ff',
    tasks: [
      { id: 't4', title: 'Implement auth module', priority: 'High', assignee: 'AJ', tag: 'Backend', dueDate: 'Jul 8' },
      { id: 't5', title: 'Dashboard UI components', priority: 'High', assignee: 'LP', tag: 'Frontend', dueDate: 'Jul 9' },
      { id: 't6', title: 'Database schema migration', priority: 'Medium', assignee: 'SM', tag: 'Database', dueDate: 'Jul 11' },
    ],
  },
  review: {
    id: 'review', title: 'In Review', color: '#22d3ee',
    tasks: [
      { id: 't7', title: 'Payment gateway integration', priority: 'High', assignee: 'RK', tag: 'Backend', dueDate: 'Jul 6' },
      { id: 't8', title: 'Mobile responsiveness fixes', priority: 'Medium', assignee: 'LP', tag: 'Frontend', dueDate: 'Jul 7' },
    ],
  },
  done: {
    id: 'done', title: 'Done', color: '#4ade80',
    tasks: [
      { id: 't9', title: 'Project setup & scaffolding', priority: 'Low', assignee: 'AJ', tag: 'DevOps', dueDate: 'Jun 30' },
      { id: 't10', title: 'Requirements gathering', priority: 'Medium', assignee: 'SM', tag: 'Planning', dueDate: 'Jun 28' },
    ],
  },
}

export const ganttTasks = [
  { id: 1, name: 'Requirements & Planning', start: 0, duration: 14, color: '#6c63ff', assignee: 'AJ', status: 'Done' },
  { id: 2, name: 'UI/UX Design', start: 10, duration: 21, color: '#a78bfa', assignee: 'LP', status: 'Done' },
  { id: 3, name: 'Frontend Development', start: 25, duration: 35, color: '#22d3ee', assignee: 'AJ', status: 'In Progress' },
  { id: 4, name: 'Backend API Development', start: 20, duration: 40, color: '#4ade80', assignee: 'SM', status: 'In Progress' },
  { id: 5, name: 'AI Module Integration', start: 45, duration: 25, color: '#fb923c', assignee: 'RK', status: 'To Do' },
  { id: 6, name: 'Testing & QA', start: 60, duration: 20, color: '#f87171', assignee: 'LP', status: 'To Do' },
  { id: 7, name: 'Deployment & Launch', start: 80, duration: 10, color: '#fbbf24', assignee: 'AJ', status: 'To Do' },
]

export const notes = [
  { id: 1, title: 'Sprint 4 Planning', date: '2025-07-05', tag: 'Sprint', content: 'Discussed sprint goals: finish auth module, complete dashboard UI, begin AI integration. Team capacity at 80%. Key risks: API delays.', attendees: ['AJ','SM','LP','RK'] },
  { id: 2, title: 'Client Demo Feedback', date: '2025-07-03', tag: 'Client', content: 'Client loved the new dashboard. Requested dark mode improvements and faster load times. Action items: optimize bundle size, tweak color contrast.', attendees: ['AJ','LP'] },
  { id: 3, title: 'Architecture Review', date: '2025-06-28', tag: 'Technical', content: 'Reviewed microservices approach. Agreed to use event-driven architecture with RabbitMQ. Database sharding plan approved.', attendees: ['AJ','SM','RK'] },
  { id: 4, title: 'Design System Kickoff', date: '2025-06-22', tag: 'Design', content: 'Defined token system, spacing scale, and component library structure. Storybook to be set up by end of week.', attendees: ['LP','AJ'] },
]

export const teamMembers = [
  { id: 1, name: 'Alex Johnson', initials: 'AJ', role: 'Full Stack Lead', color: '#6c63ff', tasks: 8, status: 'Online' },
  { id: 2, name: 'Sarah Miller', initials: 'SM', role: 'Backend Engineer', color: '#22d3ee', tasks: 6, status: 'Online' },
  { id: 3, name: 'Leo Park', initials: 'LP', role: 'Frontend & Design', color: '#a78bfa', tasks: 5, status: 'Away' },
  { id: 4, name: 'Raj Kumar', initials: 'RK', role: 'DevOps Engineer', color: '#4ade80', tasks: 4, status: 'Offline' },
]

export const activityFeed = [
  { id: 1, user: 'AJ', action: 'completed task', target: 'Database schema migration', time: '2m ago', color: '#6c63ff' },
  { id: 2, user: 'LP', action: 'commented on', target: 'Dashboard UI components', time: '15m ago', color: '#a78bfa' },
  { id: 3, user: 'SM', action: 'moved task to Review', target: 'Payment gateway integration', time: '1h ago', color: '#22d3ee' },
  { id: 4, user: 'RK', action: 'created task', target: 'Set up CI/CD pipeline', time: '2h ago', color: '#4ade80' },
  { id: 5, user: 'AJ', action: 'started sprint', target: 'Sprint 4', time: '3h ago', color: '#6c63ff' },
]

export const reportsData = {
  burndown: [
    { day: 'Mon', ideal: 100, actual: 100 },
    { day: 'Tue', ideal: 85,  actual: 88 },
    { day: 'Wed', ideal: 70,  actual: 74 },
    { day: 'Thu', ideal: 55,  actual: 60 },
    { day: 'Fri', ideal: 40,  actual: 50 },
    { day: 'Sat', ideal: 25,  actual: 38 },
    { day: 'Sun', ideal: 10,  actual: 22 },
  ],
  velocity: [
    { sprint: 'S1', points: 34 },
    { sprint: 'S2', points: 41 },
    { sprint: 'S3', points: 38 },
    { sprint: 'S4', points: 52 },
    { sprint: 'S5', points: 47 },
    { sprint: 'S6', points: 61 },
  ],
  taskStatus: [
    { name: 'Done', value: 42, color: '#4ade80' },
    { name: 'In Progress', value: 24, color: '#6c63ff' },
    { name: 'Review', value: 12, color: '#22d3ee' },
    { name: 'To Do', value: 18, color: '#6b7280' },
  ],
  memberContrib: [
    { name: 'AJ', tasks: 18, points: 95 },
    { name: 'SM', tasks: 15, points: 78 },
    { name: 'LP', tasks: 12, points: 64 },
    { name: 'RK', tasks: 10, points: 52 },
  ],
}
