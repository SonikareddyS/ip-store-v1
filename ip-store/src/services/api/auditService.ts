import { apiClient } from '@/services/api/client';
import type { AuditEvent, AuditEventType } from '@/types';

/**
 * Audit trail. The reliability page promises that "every reveal or copy of
 * your IP password in the dashboard is logged", so the UI calls these hooks
 * before it shows anything.
 */
export const auditService = {
  async log(
    type: AuditEventType,
    input: { subscriptionId?: string; detail?: string } = {},
  ): Promise<AuditEvent> {
    return apiClient.request<AuditEvent>({
      method: 'POST',
      path: '/audit/events',
      body: { type, ...input },
    });
  },

  logCredentialReveal(subscriptionId: string): Promise<AuditEvent> {
    return this.log('credential.reveal', { subscriptionId, detail: 'Password revealed in dashboard' });
  },

  logCredentialCopy(subscriptionId: string): Promise<AuditEvent> {
    return this.log('credential.copy', { subscriptionId, detail: 'Password copied from dashboard' });
  },
};
