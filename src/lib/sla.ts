import type { Priority, Status } from './constants';
import { formatDuration } from './format';
import { isActive } from './ticket-workflow';

const HOUR = 60 * 60 * 1000;

/** Time to resolve, per priority. */
export const SLA_TARGET_HOURS: Record<Priority, number> = {
  urgent: 4,
  high: 8,
  normal: 24,
  low: 72,
};

/** Share of the window left when a ticket counts as "at risk". */
const AT_RISK_SHARE = 0.25;

export type SlaState = 'on_track' | 'at_risk' | 'breached' | 'met' | 'missed';

export function slaDueAt(priority: Priority, createdAt: Date): Date {
  return new Date(createdAt.getTime() + SLA_TARGET_HOURS[priority] * HOUR);
}

/** The parts of a ticket that decide its SLA state. */
export type SlaTicket = {
  status: Status;
  createdAt: Date;
  slaDueAt: Date;
  resolvedAt: Date | null;
};

export function slaState(ticket: SlaTicket, now: Date = new Date()): SlaState {
  const due = ticket.slaDueAt.getTime();

  if (!isActive(ticket.status)) {
    const done = (ticket.resolvedAt ?? now).getTime();
    return done <= due ? 'met' : 'missed';
  }

  const left = due - now.getTime();
  if (left < 0) return 'breached';

  const windowMs = due - ticket.createdAt.getTime();
  return left <= windowMs * AT_RISK_SHARE ? 'at_risk' : 'on_track';
}

/** "3h 20m left", "2h 0m overdue" */
export function formatSlaRemaining(
  slaDue: Date,
  now: Date = new Date(),
): string {
  const diff = slaDue.getTime() - now.getTime();
  const minutes = Math.floor(Math.abs(diff) / 60_000);
  const span = formatDuration(minutes * 60);
  return diff >= 0 ? `${span} left` : `${span} overdue`;
}
