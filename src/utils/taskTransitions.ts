import { VerificationStatus } from '../types';

/**
 * Valid verification task state transitions:
 * PENDING -> ASSIGNED, CANCELLED
 * ASSIGNED -> IN_PROGRESS, PENDING, CANCELLED
 * IN_PROGRESS -> VERIFIED, REJECTED, REQUIRES_REVIEW, ASSIGNED
 * REQUIRES_REVIEW -> IN_PROGRESS, VERIFIED, REJECTED, CLOSED
 * VERIFIED -> CLOSED, REQUIRES_REVIEW
 * REJECTED -> CLOSED, REQUIRES_REVIEW
 * CLOSED -> (Terminal)
 * CANCELLED -> (Terminal)
 */
export const VALID_TASK_TRANSITIONS: Record<VerificationStatus, VerificationStatus[]> = {
  PENDING: ['ASSIGNED', 'CANCELLED'] as VerificationStatus[],
  ASSIGNED: ['IN_PROGRESS', 'PENDING', 'CANCELLED'] as VerificationStatus[],
  IN_PROGRESS: ['VERIFIED', 'REJECTED', 'REQUIRES_REVIEW', 'ASSIGNED'] as VerificationStatus[],
  REQUIRES_REVIEW: ['IN_PROGRESS', 'VERIFIED', 'REJECTED', 'CLOSED'] as VerificationStatus[],
  VERIFIED: ['CLOSED', 'REQUIRES_REVIEW'] as VerificationStatus[],
  REJECTED: ['CLOSED', 'REQUIRES_REVIEW'] as VerificationStatus[],
  CLOSED: [] as VerificationStatus[],
};

export function canTransitionTask(from: VerificationStatus, to: VerificationStatus): boolean {
  if (from === to) return true;
  const allowed = VALID_TASK_TRANSITIONS[from];
  return Array.isArray(allowed) && allowed.includes(to);
}

export function assertValidTaskTransition(from: VerificationStatus, to: VerificationStatus): void {
  if (!canTransitionTask(from, to)) {
    throw new Error(
      `Invalid task status transition: Cannot transition from '${from}' to '${to}'. Allowed transitions: ${
        VALID_TASK_TRANSITIONS[from]?.join(', ') || 'none (terminal state)'
      }`
    );
  }
}
