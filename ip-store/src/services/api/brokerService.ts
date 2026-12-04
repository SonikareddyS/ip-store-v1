import { apiClient } from '@/services/api/client';
import type { Broker, BrokerLookupResult } from '@/types';

/**
 * Broker catalogue and support requests.
 *
 * `requestBrokerSupport` is the typed handler behind the "Notify me" state in
 * the homepage broker check: it posts to /brokers/requests and returns the
 * stored request, so a CRM or support queue can pick it up later.
 */
export const brokerService = {
  async listBrokers(): Promise<Broker[]> {
    return apiClient.request<Broker[]>({ method: 'GET', path: '/brokers' });
  },

  async lookup(query: string): Promise<BrokerLookupResult> {
    const result = await apiClient.request<{ query: string; broker: Broker | null }>({
      method: 'GET',
      path: '/brokers/lookup',
      query: { q: query },
    });
    return result.broker
      ? { found: true, query: result.query, broker: result.broker }
      : { found: false, query: result.query };
  },

  async requestBrokerSupport(input: { brokerName: string; email: string }): Promise<{ id: string }> {
    return apiClient.request<{ id: string }>({
      method: 'POST',
      path: '/brokers/requests',
      body: input,
    });
  },
};
