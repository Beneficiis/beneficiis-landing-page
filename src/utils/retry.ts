export type RetryOptions = {
  attempts: number;
  delayMs: number;
};

export const defaultRetryOptions: RetryOptions = {
  attempts: 3,
  delayMs: 500,
};

export async function retry<T>(
  task: () => Promise<T>,
  {
    attempts = defaultRetryOptions.attempts,
    delayMs = defaultRetryOptions.delayMs,
  }: Partial<RetryOptions> = {},
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (attempt >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
    }
  }
}
