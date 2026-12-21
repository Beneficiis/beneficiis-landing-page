/** Executa `task` até `attempts` vezes, esperando mais a cada falha. */
export async function retry<T>(
  task: () => Promise<T>,
  { attempts = 3, delayMs = 500 } = {},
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
