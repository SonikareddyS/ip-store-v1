import { apiClient } from '@/services/api/client';
import type { Subscription, TermMonths } from '@/types';

/** Active IPs, renewals and broker changes. */
export const ipService = {
  async listSubscriptions(): Promise<Subscription[]> {
    return apiClient.request<Subscription[]>({ method: 'GET', path: '/subscriptions' });
  },

  async renew(subscriptionId: string, months: TermMonths): Promise<Subscription> {
    return apiClient.request<Subscription>({
      method: 'POST',
      path: `/subscriptions/${subscriptionId}/renew`,
      body: { months },
    });
  },

  async renewMany(subscriptionIds: string[], months: TermMonths): Promise<Subscription[]> {
    const result = await apiClient.request<{ subscriptions: Subscription[] }>({
      method: 'POST',
      path: '/subscriptions/renew',
      body: { ids: subscriptionIds, months },
    });
    return result.subscriptions;
  },

  async changeBroker(input: {
    subscriptionId: string;
    brokerId: string;
    mode: 'add' | 'switch';
  }): Promise<Subscription> {
    return apiClient.request<Subscription>({
      method: 'POST',
      path: `/subscriptions/${input.subscriptionId}/brokers`,
      body: { brokerId: input.brokerId, mode: input.mode },
    });
  },
};
