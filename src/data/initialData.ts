import { Task, Note, Collaborator } from '../types';

export const initialCollaborators: Record<string, Collaborator> = {
  sarah: {
    id: 'sarah',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    role: 'Product Lead',
  },
  dave: {
    id: 'dave',
    name: 'Dave Miller',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    role: 'Tech Lead',
  },
  elena: {
    id: 'elena',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    role: 'Design Director',
  },
  alex: {
    id: 'alex',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    role: 'Frontend Engineer',
  },
};

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    title: 'Project Alpha Ideas',
    category: 'Product',
    updatedAt: 'Today, 2:30 PM',
    isFavorite: true,
    pinned: true,
    content: `Initial thoughts on the new dashboard concept. We need to focus on high-density data display while maintaining breathing room. The current implementation feels too cluttered when user data exceeds 50 rows.

Key objectives for the redesign:

• Implement a fluid grid system (12-column desktop, 4-column mobile).
• Establish clear visual hierarchy using tonal elevation rather than heavy drop shadows.
• Introduce a 'focus mode' that collapses side panels during deep work sessions.

I reviewed the competitor analysis provided by marketing. While they excel at onboarding, their daily-use friction is high. We can win by minimizing clicks for core actions. Let's explore adding a global quick-action command palette (Cmd+K).

Need to sync with engineering tomorrow to validate technical constraints on the WebGL data visualizations. Are we still constrained by older Safari versions?`,
  },
  {
    id: 'note-2',
    title: 'Weekly Sync Notes',
    category: 'Team',
    updatedAt: 'Yesterday',
    isFavorite: false,
    content: `Discussed Q3 goals and resource allocation for the upcoming sprint cycle.

Action items:
• Finalize engineering sprint backlog by Thursday
• Review design tokens alignment with brand guidelines
• Check API rate limits on cloud telemetry ingestion before production launch`,
  },
  {
    id: 'note-3',
    title: 'Design System Updates',
    category: 'Design',
    updatedAt: 'Oct 12',
    isFavorite: true,
    content: `Added new tonal elevation values and refined the dark mode color palette.

Key changes:
- Deep obsidian base (#0D0F14)
- Violet brand accent (#8B5CF6 / #7C5CFC)
- High-contrast typography and subtle 1px perimeter borders for crisp contrast
- Updated Figma tokens mapping against the latest JSON spec`,
  },
  {
    id: 'note-4',
    title: 'Client Feedback: Acme Corp',
    category: 'Clients',
    updatedAt: 'Oct 10',
    isFavorite: false,
    content: `They requested more granular export options for the reports module.

Requirements:
- CSV export for raw time-series metrics
- Single-page executive summary PDF with custom branding
- Automated weekly scheduled digest emails`,
  },
  {
    id: 'note-5',
    title: 'Grocery List',
    category: 'Personal',
    updatedAt: 'Yesterday',
    isFavorite: false,
    content: `- Almond milk
- Coffee beans (dark roast)
- Avocados
- Sourdough loaf
- Greek yogurt
- Olive oil (cold pressed)`,
  },
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Send project proposal',
    description: 'Finalize client quote and roadmap for Acme Corp proposal submission.',
    date: 'today',
    dateLabel: 'Today',
    time: '8:00 AM',
    priority: 'high',
    completed: false,
    isOverdue: true,
    tags: ['Work', 'Strategy'],
    isFavorite: true,
    createdAt: '2026-10-24T08:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Finalize Q4 Strategy Deck',
    description: 'Review marketing spend and align with product launch dates. Need approval from Sarah before final export.',
    date: 'today',
    dateLabel: 'Today',
    time: '14:00 - 15:30',
    priority: 'high',
    completed: false,
    tags: ['Work', 'Strategy'],
    collaborators: [initialCollaborators.sarah],
    isFavorite: true,
    createdAt: '2026-10-24T09:00:00Z',
  },
  {
    id: 'task-3',
    title: 'Review team designs',
    description: 'Review the high-fidelity mockups for the mobile focus mode and note detail views.',
    date: 'today',
    dateLabel: 'Today',
    time: '11:00 AM',
    priority: 'med',
    completed: false,
    tags: ['Design'],
    collaborators: [initialCollaborators.elena],
    createdAt: '2026-10-24T09:30:00Z',
  },
  {
    id: 'task-4',
    title: 'Team Sync',
    description: 'Weekly standup and blockages review.',
    date: 'today',
    dateLabel: 'Today',
    time: '10:00 - 10:30',
    priority: 'med',
    completed: false,
    tags: ['Work'],
    collaborators: [initialCollaborators.sarah, initialCollaborators.dave],
    createdAt: '2026-10-24T09:45:00Z',
  },
  {
    id: 'task-5',
    title: 'Weekly sync prep',
    description: 'Prepare metrics dashboard and sprint goals slide deck.',
    date: 'today',
    dateLabel: 'Today',
    time: '13:00 PM',
    priority: 'low',
    completed: false,
    tags: ['Work'],
    createdAt: '2026-10-24T10:00:00Z',
  },
  {
    id: 'task-6',
    title: 'Design System Review',
    description: 'Check new color tokens mapping in Figma against latest JSON spec.',
    date: 'today',
    dateLabel: 'Today',
    time: '16:00 PM',
    priority: 'med',
    completed: false,
    tags: ['Design'],
    collaborators: [initialCollaborators.elena],
    createdAt: '2026-10-24T10:15:00Z',
  },
  {
    id: 'task-7',
    title: 'Morning workout',
    description: '45-minute HIIT cardio and core training session.',
    date: 'today',
    dateLabel: 'Today',
    time: '07:00 AM',
    priority: 'low',
    completed: true,
    tags: ['Personal'],
    createdAt: '2026-10-24T07:00:00Z',
  },
  {
    id: 'task-8',
    title: 'Inbox Zero',
    description: 'Clear out weekend emails and triage urgent customer requests.',
    date: 'today',
    dateLabel: 'Today',
    time: '08:30 AM',
    priority: 'low',
    completed: true,
    tags: ['Work'],
    createdAt: '2026-10-24T08:30:00Z',
  },
  // Tomorrow (Oct 25)
  {
    id: 'task-9',
    title: 'Finalize Q4 Strategy Deck',
    description: 'Review all marketing metrics from Q3 and compile the executive summary. Needs input from Sarah before final export.',
    date: '2026-10-25',
    dateLabel: 'Tomorrow, Oct 25',
    time: '09:00 AM - 10:30 AM',
    priority: 'high',
    completed: false,
    tags: ['Work', 'Strategy'],
    collaborators: [initialCollaborators.sarah],
    createdAt: '2026-10-24T11:00:00Z',
  },
  {
    id: 'task-10',
    title: 'Sync with Product Team',
    description: 'Cross-functional alignment on upcoming sprint deliverables.',
    date: '2026-10-25',
    dateLabel: 'Tomorrow, Oct 25',
    time: '01:00 PM',
    priority: 'med',
    completed: false,
    tags: ['Work'],
    collaborators: [initialCollaborators.sarah, initialCollaborators.dave, initialCollaborators.alex],
    createdAt: '2026-10-24T11:15:00Z',
  },
  {
    id: 'task-11',
    title: 'Update Design System Tokens',
    description: 'Sync semantic token variables in tailwind config with new brand styleguide.',
    date: '2026-10-25',
    dateLabel: 'Tomorrow, Oct 25',
    time: 'Anytime',
    priority: 'low',
    completed: false,
    tags: ['Design', 'Engineering'],
    collaborators: [initialCollaborators.elena],
    createdAt: '2026-10-24T11:30:00Z',
  },
  // Thursday, Oct 26
  {
    id: 'task-12',
    title: 'Client Feedback Review',
    description: 'Walkthrough Acme Corp requirements and document API schema updates.',
    date: '2026-10-26',
    dateLabel: 'Thursday, Oct 26',
    time: '10:00 AM',
    priority: 'med',
    completed: false,
    tags: ['Work'],
    collaborators: [initialCollaborators.dave],
    createdAt: '2026-10-24T12:00:00Z',
  },
  // Friday, Oct 27 (Empty slot in screenshot 3)
];
