import m from 'mithril';
import { env } from '@/config/env';

export class HttpError extends Error {
  readonly status: number;
  readonly payload: unknown;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

export type RequestBody = m.RequestOptions<unknown>['body'];

export interface RequestOptions {
  params?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
  body?: RequestBody;
  signal?: AbortSignal;
}

function buildUrl(path: string, params?: RequestOptions['params']): string {
  const normalizedBase = env.VITE_API_BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

async function request<T>(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  try {
    return await m.request<T>({
      method,
      url: buildUrl(path, options.params),
      body: options.body,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      config: options.signal
        ? (xhr) => {
            options.signal?.addEventListener('abort', () => xhr.abort(), { once: true });
          }
        : undefined,
    });
  } catch (err: unknown) {
    if (typeof err === 'object' && err !== null && 'code' in err) {
      const mithrilErr = err as { code?: number; response?: unknown; message?: string };
      throw new HttpError(
        mithrilErr.code ?? 500,
        mithrilErr.message ?? 'Request failed',
        mithrilErr.response,
      );
    }
    throw err;
  }
}

export const httpClient = {
  get: <T>(path: string, options?: RequestOptions) => request<T>('GET', path, options),
  post: <T>(path: string, body?: RequestBody, options?: RequestOptions) =>
    request<T>('POST', path, { ...options, body }),
  put: <T>(path: string, body?: RequestBody, options?: RequestOptions) =>
    request<T>('PUT', path, { ...options, body }),
  patch: <T>(path: string, body?: RequestBody, options?: RequestOptions) =>
    request<T>('PATCH', path, { ...options, body }),
  del: <T>(path: string, options?: RequestOptions) => request<T>('DELETE', path, options),
};
