// Intercepts fetch calls to /api/* and returns mock data when no backend is running.
// This is installed once at app startup via installMockApi().

import { mockCategories, mockProducts, mockStoreSummary } from "./mockData";

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function matchPath(url: string, pattern: RegExp): RegExpMatchArray | null {
  try {
    const path = new URL(url, window.location.origin).pathname;
    return path.match(pattern);
  } catch {
    return url.match(pattern);
  }
}

const originalFetch = window.fetch.bind(window);

async function mockFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();

  // Only intercept /api/* routes
  if (!url.includes("/api/")) {
    return originalFetch(input, init);
  }

  // Try the real backend first; fall back to mock on network error
  try {
    const res = await originalFetch(input, init);
    // If the server returned a non-OK response (e.g. 404/500), fall through to mock
    if (res.ok) return res;
  } catch {
    // Network error — backend not running, use mock
  }

  // ── Route matching ──────────────────────────────────────────────────────────

  // GET /api/healthz
  if (method === "GET" && url.includes("/api/healthz")) {
    return jsonResponse({ status: "ok" });
  }

  // GET /api/categories
  if (method === "GET" && url.includes("/api/categories")) {
    return jsonResponse(mockCategories);
  }

  // GET /api/store/summary
  if (method === "GET" && url.includes("/api/store/summary")) {
    return jsonResponse(mockStoreSummary);
  }

  // GET /api/products/:id
  const productByIdMatch = matchPath(url, /\/api\/products\/(\d+)/);
  if (productByIdMatch && method === "GET") {
    const id = parseInt(productByIdMatch[1]);
    const product = mockProducts.find((p) => p.id === id);
    return product ? jsonResponse(product) : jsonResponse({ message: "Not found" }, 404);
  }

  // GET /api/products (with optional query params)
  if (method === "GET" && url.includes("/api/products")) {
    let results = [...mockProducts];
    try {
      const searchParams = new URL(url, window.location.origin).searchParams;
      const category = searchParams.get("category");
      const search = searchParams.get("search");
      const featured = searchParams.get("featured");

      if (category) results = results.filter((p) => p.category === category);
      if (search) {
        const q = search.toLowerCase();
        results = results.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q),
        );
      }
      if (featured === "true") results = results.filter((p) => p.featured);
    } catch {
      // ignore param parsing errors
    }
    return jsonResponse(results);
  }

  // GET /api/orders
  if (method === "GET" && url.includes("/api/orders")) {
    return jsonResponse([]);
  }

  // POST /api/orders
  if (method === "POST" && url.includes("/api/orders")) {
    const body = init?.body ? JSON.parse(init.body as string) : {};
    return jsonResponse({ id: Date.now(), ...body, status: "pending", createdAt: new Date().toISOString() }, 201);
  }

  // Fallback
  return jsonResponse({ message: "Mock: route not found" }, 404);
}

let installed = false;

export function installMockApi(): void {
  if (installed) return;
  installed = true;
  window.fetch = mockFetch as typeof fetch;
  console.info("[MockAPI] Installed — API calls will use mock data when backend is unavailable.");
}
