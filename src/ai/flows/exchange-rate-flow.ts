
'use server';
/**
 * @fileOverview A flow to get the current exchange rate between two currencies.
 *
 * - getExchangeRate - A function that returns the exchange rate.
 */
import type {
  ExchangeRateInput,
  ExchangeRateOutput,
} from './exchange-rate-types';

/**
 * Fetches the exchange rate from ExchangeRate-API or returns a mock rate.
 */
export async function getExchangeRate(
  input: ExchangeRateInput
): Promise<ExchangeRateOutput> {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;

  // If the API key is not set or is the placeholder, return a mock rate.
  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    console.warn("ExchangeRate-API key not found or is a placeholder. Using mock exchange rate.");
    // Mock rate based on recent values for MAD to RUB
    return { rate: 8.52 }; 
  }

  const url = `https://v6.exchangerate-api.com/v6/${apiKey}/pair/${input.from}/${input.to}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      // Log the detailed error from the API if the request fails
      const errorBody = await response.text();
      console.error(`API request failed with status ${response.status}: ${errorBody}`);
      throw new Error(`API request failed.`);
    }

    const data = await response.json();

    if (data.result !== 'success') {
      // Handle API-specific errors (e.g., invalid currency code)
      console.error(`ExchangeRate-API error: ${data['error-type']}`);
      throw new Error(`ExchangeRate-API returned an error.`);
    }
    
    const exchangeRate = data.conversion_rate;

    if (typeof exchangeRate !== 'number') {
        console.error('Conversion rate not found or is not a number in API response:', data);
        throw new Error('Invalid conversion rate in API response.');
    }

    return { rate: exchangeRate };
  } catch (error: any) {
    // This catch block handles network errors or errors thrown from the try block.
    console.error('Error fetching real exchange rate:', error.message);
    console.warn(`Falling back to mock exchange rate due to an error.`);
    return { rate: 8.52 };
  }
}
