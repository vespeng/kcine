export interface RetryPolicy {
  retries?: number;
  delay?: (attempt: number) => number;
  shouldRetry?: (error: unknown) => boolean;
}

const DEFAULT_RETRIES = 3;
const DEFAULT_DELAY = 200;

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  policy: RetryPolicy = {},
): Promise<T> {
  const retries = policy.retries ?? DEFAULT_RETRIES;
  const shouldRetry = policy.shouldRetry ?? (() => true);
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (isAbortError(error) || attempt === retries || !shouldRetry(error)) {
        throw error;
      }
      const delay = policy.delay?.(attempt) ?? DEFAULT_DELAY * (attempt + 1);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}
