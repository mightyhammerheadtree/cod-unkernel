import { mount } from 'svelte';
import DirectApp from './DirectApp.svelte';
import type { FetchedResponse } from './runtime';
import type { SpawnSession } from './spawn';

export type DirectMountOptions = {
  session?: SpawnSession;
  uid?: string;
  initialInput?: string;
  testRequest?: (
    url: string,
    init: {
      method?: string;
      headers?: [string, string][];
      body?: ArrayBuffer;
      signal?: AbortSignal;
    },
  ) => Promise<FetchedResponse>;
};

/**
 * Original Cod opened an about:blank tab and mounted the application into it.
 * This does the same thing: the CodeHS page owns the runtime, and the new tab
 * is the Pulsar client. No hosted Cod page or service worker is involved.
 */
export const mountDirect = (appWindow: Window, options: DirectMountOptions = {}) => {
  const { document } = appWindow;
  document.open();
  document.write(
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cod</title></head><body></body></html>',
  );
  document.close();
  document.title = 'Cod';

  return mount(DirectApp, {
    target: document.body,
    props: {
      appWindow,
      session: options.session,
      uid: options.uid,
      initialInput: options.initialInput,
      testRequest: options.testRequest,
    },
  });
};
