// Plain values shared by the database schema and the browser.
// Kept out of schema.ts so client components don't bundle Drizzle.

export const ROLES = ['user', 'agent', 'admin'] as const;
export type Role = (typeof ROLES)[number];

/** Agents and admins work the queue. Everyone else is a requester. */
export const STAFF_ROLES = [
  'agent',
  'admin',
] as const satisfies readonly Role[];

/** In the interface a plain user is a requester. */
export const ROLE_LABELS: Record<Role, string> = {
  user: 'Requester',
  agent: 'Agent',
  admin: 'Admin',
};

export const STATUSES = [
  'new',
  'open',
  'pending',
  'resolved',
  'closed',
] as const;
export type Status = (typeof STATUSES)[number];

export const PRIORITIES = ['low', 'normal', 'high', 'urgent'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const CATEGORIES = [
  'hardware',
  'software',
  'network',
  'account',
  'other',
] as const;
export type Category = (typeof CATEGORIES)[number];
