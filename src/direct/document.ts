export type FrameRequest = {
  source: 'cod-direct';
  id: string;
  type: 'fetch' | 'navigate';
  url: string;
  method: string;
  headers: [string, string][];
  body?: string;
  bodyEncoding?: 'base64' | 'text';
  responseType?: string;
};

const BRIDGE = String.raw`
(() => {
  if (window.__codDirectBridge) return;
  window.__codDirectBridge = true;
  const pending = new Map();
  const send = (type, payload) => parent.postMessage({ source: 'cod-direct', type, ...payload }, '*');
  const bytesToBase64 = (bytes) => {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  };
  const textToBase64 = (text) => bytesToBase64(new TextEncoder().encode(text));
  const bodyToBase64 = async (body) => {
    if (body == null) return undefined;
    if (typeof body === 'string') return { body: textToBase64(body), bodyEncoding: 'base64' };
    if (body instanceof URLSearchParams) return { body: textToBase64(body.toString()), bodyEncoding: 'base64' };
    if (body instanceof ArrayBuffer) return { body: bytesToBase64(new Uint8Array(body)), bodyEncoding: 'base64' };
    if (ArrayBuffer.isView(body)) return { body: bytesToBase64(new Uint8Array(body.buffer, body.byteOffset, body.byteLength)), bodyEncoding: 'base64' };
    if (body instanceof Blob) return { body: bytesToBase64(new Uint8Array(await body.arrayBuffer())), bodyEncoding: 'base64' };
    return { body: textToBase64(String(body)), bodyEncoding: 'base64' };
  };
  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.source !== 'cod-direct-response' || !data.id) return;
    const entry = pending.get(data.id);
    if (!entry) return;
    pending.delete(data.id);
    if (data.error) entry.reject(new TypeError(data.error));
    else entry.resolve(data);
  });
  const request = async (url, init = {}) => {
    const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const headers = [];
    new Headers(init.headers || {}).forEach((value, key) => headers.push([key, value]));
    const encoded = await bodyToBase64(init.body);
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      send('fetch', {
        id,
        url: new URL(url, document.baseURI).href,
        method: (init.method || 'GET').toUpperCase(),
        headers,
        ...encoded,
      });
    });
  };
  const nativeFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    let url;
    let options = { ...init };
    if (input instanceof Request) {
      url = input.url;
      options = {
        method: init.method || input.method,
        headers: init.headers || input.headers,
        body: init.body !== undefined ? init.body : (input.method === 'GET' || input.method === 'HEAD' ? undefined : await input.clone().arrayBuffer()),
        signal: init.signal || input.signal,
      };
    } else {
      url = String(input);
    }
    if (!/^https?:/i.test(new URL(url, document.baseURI).href)) return nativeFetch(input, init);
    const response = await request(url, options);
    return new Response(response.body ? Uint8Array.from(atob(response.body), c => c.charCodeAt(0)) : null, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  };
  class CodXHR {
    constructor() {
      this.readyState = 0;
      this.status = 0;
      this.statusText = '';
      this.response = null;
      this.responseText = '';
      this.responseType = '';
      this.responseURL = '';
      this.timeout = 0;
      this.withCredentials = false;
      this._headers = [];
      this._responseHeaders = [];
      this._listeners = {};
    }
    open(method, url) { this._method = method; this._url = url; this.readyState = 1; this._fire('readystatechange'); }
    setRequestHeader(name, value) { this._headers.push([name, value]); }
    getResponseHeader(name) { const row = this._responseHeaders.find(([k]) => k.toLowerCase() === name.toLowerCase()); return row ? row[1] : null; }
    getAllResponseHeaders() { return this._responseHeaders.map(([k, v]) => k + ': ' + v + '\r\n').join(''); }
    addEventListener(type, fn) { (this._listeners[type] ||= []).push(fn); }
    removeEventListener(type, fn) { this._listeners[type] = (this._listeners[type] || []).filter(x => x !== fn); }
    _fire(type) { const event = { type, target: this, currentTarget: this }; if (typeof this['on' + type] === 'function') this['on' + type](event); for (const fn of this._listeners[type] || []) fn(event); }
    async send(body) {
      try {
        const response = await request(this._url, { method: this._method, headers: this._headers, body });
        this.status = response.status;
        this.statusText = response.statusText;
        this.responseURL = response.url || this._url;
        this._responseHeaders = response.headers || [];
        const bytes = response.body ? Uint8Array.from(atob(response.body), c => c.charCodeAt(0)) : new Uint8Array();
        if (this.responseType === 'arraybuffer') this.response = bytes.buffer;
        else if (this.responseType === 'blob') this.response = new Blob([bytes]);
        else { this.response = new TextDecoder().decode(bytes); this.responseText = this.response; }
        this.readyState = 4;
        this._fire('readystatechange');
        this._fire('load');
        this._fire('loadend');
      } catch (error) {
        this._fire('error');
        this._fire('loadend');
      }
    }
    abort() { this._fire('abort'); this._fire('loadend'); }
  }
  window.XMLHttpRequest = CodXHR;
  const go = (url, method = 'GET', body) => send('navigate', { url: new URL(url, document.baseURI).href, method, body });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download')) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) return;
    event.preventDefault();
    go(anchor.href);
  }, true);
  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!form || !form.action) return;
    event.preventDefault();
    const method = (form.method || 'GET').toUpperCase();
    const data = new URLSearchParams();
    for (const [key, value] of new FormData(form)) data.append(key, typeof value === 'string' ? value : value.name);
    if (method === 'GET') {
      const url = new URL(form.action, document.baseURI);
      for (const [key, value] of data) url.searchParams.append(key, value);
      go(url.href);
    } else {
      go(form.action, 'POST', data.toString());
    }
  }, true);
})();
`;

const escapeInlineScript = (source: string) =>
  source.replace(/<\/script/gi, (match) => `<\\/${match.slice(2)}`);

const firstHeader = (headers: [string, string][], name: string) =>
  headers.find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1];

const bytesToBase64 = (bytes: Uint8Array) => {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
};

export function buildDocument(
  html: string,
  url: string,
  resources: Map<string, { body: Uint8Array; contentType: string }>,
) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const base = new URL(url);

  for (const element of [...doc.querySelectorAll('base, meta[http-equiv]')]) {
    if (element.tagName === 'BASE') element.remove();
    else if ((element.getAttribute('http-equiv') || '').toLowerCase() === 'content-security-policy') {
      element.remove();
    }
  }

  const baseElement = doc.createElement('base');
  baseElement.href = base.href;
  doc.head.prepend(baseElement);

  const proxyResource = (element: Element, attr: string) => {
    const value = element.getAttribute(attr);
    if (!value || /^(data|blob|javascript|mailto|tel):/i.test(value)) return;
    let absolute: string;
    try {
      absolute = new URL(value, base).href;
    } catch {
      return;
    }
    const resource = resources.get(absolute);
    if (!resource) return;
    const data = `data:${resource.contentType};base64,${bytesToBase64(resource.body)}`;
    element.setAttribute(attr, data);
    element.removeAttribute('integrity');
    element.removeAttribute('crossorigin');
    element.removeAttribute('srcset');
  };

  for (const image of [...doc.querySelectorAll('img[src], source[src], video[poster]')]) {
    proxyResource(image, image.hasAttribute('poster') ? 'poster' : 'src');
  }

  for (const link of [...doc.querySelectorAll('link[href]')]) {
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    if (rel.includes('stylesheet') || rel.includes('icon')) {
      proxyResource(link, 'href');
    }
  }

  for (const script of [...doc.querySelectorAll('script[src]')]) {
    const src = script.getAttribute('src');
    if (!src) continue;
    let absolute: string;
    try {
      absolute = new URL(src, base).href;
    } catch {
      continue;
    }
    const resource = resources.get(absolute);
    if (!resource || script.getAttribute('type') === 'module') continue;
    const text = new TextDecoder().decode(resource.body);
    script.removeAttribute('src');
    script.removeAttribute('integrity');
    script.removeAttribute('crossorigin');
    script.removeAttribute('defer');
    script.removeAttribute('async');
    script.textContent = escapeInlineScript(text);
  }

  const bridge = doc.createElement('script');
  bridge.textContent = BRIDGE;
  doc.head.prepend(bridge);

  return `<!doctype html>\n${doc.documentElement.outerHTML}`;
}

export function resourceUrls(html: string, url: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const base = new URL(url);
  const urls = new Set<string>();
  const add = (value: string | null) => {
    if (!value || /^(data|blob|javascript|mailto|tel):/i.test(value)) return;
    try {
      urls.add(new URL(value, base).href);
    } catch {
      // ignore malformed URLs
    }
  };

  for (const image of [...doc.querySelectorAll('img[src], source[src], video[poster]')]) {
    add(image.getAttribute(image.hasAttribute('poster') ? 'poster' : 'src'));
  }
  for (const link of [...doc.querySelectorAll('link[href]')]) {
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    if (rel.includes('stylesheet') || rel.includes('icon')) add(link.getAttribute('href'));
  }
  for (const script of [...doc.querySelectorAll('script[src]')]) {
    if (script.getAttribute('type') !== 'module') add(script.getAttribute('src'));
  }
  return [...urls];
}

export function headerValue(headers: [string, string][], name: string) {
  return firstHeader(headers, name);
}
