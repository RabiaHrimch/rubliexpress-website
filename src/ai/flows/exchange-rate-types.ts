/**
 * @fileOverview Types for the exchange rate flow.
 *
 * - ExchangeRateInput - The input type for the getExchangeRate function.
 * - ExchangeRateOutput - The return type for the getExchangerate function.
 */

import { z } from 'zod';

export const ExchangeRateInputSchema = z.object({
  from: z.string().describe('The currency to convert from (e.g., MAD)'),
  to: z.string().describe('The currency to convert to (e.g., RUB)'),
});
export type ExchangeRateInput = z.infer<typeof ExchangeRateInputSchema>;

export const ExchangeRateOutputSchema = z.object({
  rate: z.number().describe('The conversion rate.'),
});
export type ExchangeRateOutput = z.infer<typeof ExchangeRateOutputSchema>;
