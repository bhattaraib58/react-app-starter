import { z } from 'zod';

const timeout = z.number().int().min(1).max(60);

/**
 * Validate the playground timeout before sending a request.
 *
 * @param {number} value - Timeout in seconds from the number input.
 * @returns {true|string} True for an integer from 1 to 60, otherwise a form validation message.
 */
export function validateTimeout(value) {
  return timeout.safeParse(value).success || 'Enter a whole number from 1 to 60.';
}
