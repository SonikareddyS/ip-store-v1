import { apiClient } from '@/services/api/client';
import type { Order, OrderConfig, PaymentMethod, Quote } from '@/types';

/**
 * Order / checkout. Payment goes through `payments` so a PSP integration
 * (Razorpay, Cashfree) only replaces that one adapter.
 */
export const orderService = {
  async createOrder(input: {
    config: OrderConfig;
    quote: Quote;
    paymentMethod: PaymentMethod;
  }): Promise<Order> {
    return apiClient.request<Order>({
      method: 'POST',
      path: '/orders',
      body: input,
    });
  },
};
