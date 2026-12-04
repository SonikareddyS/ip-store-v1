import { apiClient } from '@/services/api/client';
import { brand } from '@/config/siteConfig';
import { formatInr } from '@/lib/pricing';
import type { Invoice } from '@/types';

/**
 * GST invoices. The mock adapter returns invoice data; `download` turns it
 * into a text file client-side so the flow is testable end to end. Point
 * `download` at a signed PDF URL when the backend issues one.
 */
export const invoiceService = {
  async getInvoice(subscriptionId: string): Promise<Invoice> {
    return apiClient.request<Invoice>({
      method: 'GET',
      path: `/subscriptions/${subscriptionId}/invoice`,
    });
  },

  async download(subscriptionId: string): Promise<{ filename: string; invoice: Invoice }> {
    const invoice = await this.getInvoice(subscriptionId);
    const lines = [
      brand.name,
      `GST invoice ${invoice.number}`,
      '',
      `Issued: ${new Date(invoice.issuedAt).toLocaleDateString('en-IN')}`,
      `IP reference: ${invoice.subscriptionId}`,
      `Period: ${new Date(invoice.periodStart).toLocaleDateString('en-IN')} to ${new Date(
        invoice.periodEnd,
      ).toLocaleDateString('en-IN')}`,
      '',
      `Amount before GST: ${formatInr(invoice.amountInr)}`,
      `GST 18%: ${formatInr(invoice.gstInr)}`,
      `Total: ${formatInr(invoice.totalInr)}`,
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${invoice.number.replace(/\//g, '-')}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);

    return { filename: anchor.download, invoice };
  },
};
