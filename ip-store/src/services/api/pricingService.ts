import { apiClient } from '@/services/api/client';
import { calculateQuote } from '@/lib/pricing';
import type { Quote, QuoteInput } from '@/types';

/**
 * Pricing. The mock adapter answers with the same pure engine the calculator
 * uses; a live backend can price server-side (tax rules, promo codes) without
 * a component change.
 */
export const pricingService = {
  async getQuote(input: QuoteInput): Promise<Quote> {
    return apiClient.request<Quote>({
      method: 'GET',
      path: '/pricing/quote',
      query: {
        protocol: input.protocol,
        months: input.months,
        quantity: input.quantity,
        extraBrokers: input.extraBrokers,
      },
    });
  },

  /** Synchronous estimate for instant UI feedback; never used for billing. */
  estimate(input: QuoteInput): Quote {
    return calculateQuote(input);
  },
};
