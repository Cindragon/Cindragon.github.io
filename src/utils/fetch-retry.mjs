const TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 3;

/**
 * GET 並讀完內容；每次嘗試最多 10 秒，連線錯誤、逾時、429、5xx 最多試 3 次。
 * 只用於 GET（冪等），重試不會有副作用。
 * @template T
 * @param {string} url
 * @param {(res: Response) => Promise<T>} read
 * @returns {Promise<T>}
 */
export async function fetchWithRetry(url, read) {
  for (let attempt = 1; ; attempt++) {
    let retryable = true;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) {
        retryable = res.status === 429 || res.status >= 500;
        throw new Error(`HTTP ${res.status}`);
      }
      return await read(res);
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      if (!retryable || attempt >= MAX_ATTEMPTS) {
        throw new Error(`GET ${new URL(url).host} failed after ${attempt} attempt(s): ${reason}`, { cause: err });
      }
      // 指數退避（0.5s、1s）加上隨機抖動
      const delay = 500 * 2 ** (attempt - 1) * (1 + Math.random());
      console.warn(`[fetch] ${new URL(url).host}: ${reason}, retry ${attempt}/${MAX_ATTEMPTS - 1}`);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}
