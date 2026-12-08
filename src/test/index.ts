// Local harness. It uses Cod's real about:blank launcher and Pulsar-client UI,
// with only the network transport replaced by the browser's own fetch so the
// flow can be tested without a CodeHS container or a public UDP tunnel.
import type { FetchedResponse } from '../direct/runtime';

const localRequest = async (
  url: string,
  init: {
    method?: string;
    headers?: [string, string][];
    body?: ArrayBuffer;
    signal?: AbortSignal;
  },
): Promise<FetchedResponse> => {
  const response = await fetch(url, {
    method: init.method,
    headers: init.headers,
    body: init.body,
    signal: init.signal,
  });
  return {
    status: response.status,
    statusText: response.statusText,
    headers: [...response.headers],
    body: new Uint8Array(await response.arrayBuffer()),
    url: response.url || url,
  };
};

(globalThis as typeof globalThis & { __COD_TEST__?: unknown }).__COD_TEST__ = {
  mount: {
    initialInput: `${location.origin}/README.md`,
    testRequest: localRequest,
  },
};

await import('../bootstrap/index');
