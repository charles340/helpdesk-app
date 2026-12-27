import { describe, expect, it } from 'vitest';
import { STATUSES } from './constants';
import { allowedTransitions, canTransition, isActive } from './ticket-workflow';

describe('a requester', () => {
  it('can withdraw a ticket nobody has resolved yet', () => {
    expect(allowedTransitions('new', 'user')).toEqual(['closed']);
    expect(canTransition('pending', 'closed', 'user')).toBe(true);
  });

  it('can reopen or confirm a resolved ticket', () => {
    expect(allowedTransitions('resolved', 'user')).toEqual(['open', 'closed']);
  });

  it('cannot move tickets along for the agents', () => {
    expect(canTransition('new', 'open', 'user')).toBe(false);
    expect(canTransition('open', 'resolved', 'user')).toBe(false);
    expect(allowedTransitions('closed', 'user')).toEqual([]);
  });
});

describe('staff', () => {
  it('can reopen closed tickets', () => {
    expect(canTransition('closed', 'open', 'agent')).toBe(true);
    expect(canTransition('closed', 'open', 'admin')).toBe(true);
  });

  it('are never offered the current status', () => {
    for (const status of STATUSES) {
      expect(allowedTransitions(status, 'agent')).not.toContain(status);
    }
  });
});

describe('isActive', () => {
  it('is true until a ticket is resolved', () => {
    expect(isActive('new')).toBe(true);
    expect(isActive('open')).toBe(true);
    expect(isActive('pending')).toBe(true);
    expect(isActive('resolved')).toBe(false);
    expect(isActive('closed')).toBe(false);
  });
});
