/**
 * Self-contained API client for Sangam Kirana Store.
 * Replaces the @workspace/api-client-react monorepo package.
 */
import { useQuery, useMutation } from "@tanstack/react-query";
import type {
  UseQueryOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryResult,
  QueryKey,
} from "@tanstack/react-query";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  category: string;
  imageUrl: string;
  stock: number;
  unit: string;
  featured: boolean;
  createdAt: string;
}

export interface CreateProductBody {
  name: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  category: string;
  imageUrl: string;
  stock: number;
  unit: string;
  featured: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
}

export interface CreateOrderBody {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  cardNumber?: string | null;
  cardExpiry?: string | null;
  cardCvv?: string | null;
}

export interface StoreSummary {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  featuredCount: number;
  categories: number;
}

export interface ListProductsParams {
  category?: string;
  search?: string;
  featured?: boolean;
}

// ─── Fetch helper ─────────────────────────────────────────────────────────────

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

// ─── Query keys ───────────────────────────────────────────────────────────────

export const getListProductsQueryKey = (params?: ListProductsParams) =>
  ["/api/products", ...(params ? [params] : [])] as const;

export const getListCategoriesQueryKey = () => ["/api/categories"] as const;

export const getListOrdersQueryKey = () => ["/api/orders"] as const;

export const getGetOrderQueryKey = (id: number) => [`/api/orders/${id}`] as const;

export const getGetStoreSummaryQueryKey = () => ["/api/store/summary"] as const;

// ─── Products ─────────────────────────────────────────────────────────────────

function buildProductsUrl(params?: ListProductsParams): string {
  const p = new URLSearchParams();
  if (params?.category) p.append("category", params.category);
  if (params?.search) p.append("search", params.search);
  if (params?.featured !== undefined) p.append("featured", String(params.featured));
  const qs = p.toString();
  return qs ? `/api/products?${qs}` : "/api/products";
}

export function useListProducts<TData = Product[]>(
  params?: ListProductsParams,
  options?: { query?: UseQueryOptions<Product[], Error, TData> },
): UseQueryResult<TData, Error> & { queryKey: QueryKey } {
  const queryKey = getListProductsQueryKey(params);
  const query = useQuery<Product[], Error, TData>({
    queryKey,
    queryFn: () => apiFetch<Product[]>(buildProductsUrl(params)),
    ...options?.query,
  }) as UseQueryResult<TData, Error> & { queryKey: QueryKey };
  query.queryKey = queryKey;
  return query;
}

export function useCreateProduct<TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Product, Error, { data: CreateProductBody }, TContext> },
): UseMutationResult<Product, Error, { data: CreateProductBody }, TContext> {
  return useMutation<Product, Error, { data: CreateProductBody }, TContext>({
    mutationFn: ({ data }) =>
      apiFetch<Product>("/api/products", { method: "POST", body: JSON.stringify(data) }),
    ...options?.mutation,
  });
}

export function useUpdateProduct<TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Product, Error, { id: number; data: CreateProductBody }, TContext> },
): UseMutationResult<Product, Error, { id: number; data: CreateProductBody }, TContext> {
  return useMutation<Product, Error, { id: number; data: CreateProductBody }, TContext>({
    mutationFn: ({ id, data }) =>
      apiFetch<Product>(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    ...options?.mutation,
  });
}

export function useDeleteProduct<TContext = unknown>(
  options?: { mutation?: UseMutationOptions<void, Error, { id: number }, TContext> },
): UseMutationResult<void, Error, { id: number }, TContext> {
  return useMutation<void, Error, { id: number }, TContext>({
    mutationFn: ({ id }) =>
      apiFetch<void>(`/api/products/${id}`, { method: "DELETE" }),
    ...options?.mutation,
  });
}

// ─── Categories ───────────────────────────────────────────────────────────────

export function useListCategories<TData = Category[]>(
  options?: { query?: UseQueryOptions<Category[], Error, TData> },
): UseQueryResult<TData, Error> & { queryKey: QueryKey } {
  const queryKey = getListCategoriesQueryKey();
  const query = useQuery<Category[], Error, TData>({
    queryKey,
    queryFn: () => apiFetch<Category[]>("/api/categories"),
    ...options?.query,
  }) as UseQueryResult<TData, Error> & { queryKey: QueryKey };
  query.queryKey = queryKey;
  return query;
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export function useListOrders<TData = Order[]>(
  options?: { query?: UseQueryOptions<Order[], Error, TData> },
): UseQueryResult<TData, Error> & { queryKey: QueryKey } {
  const queryKey = getListOrdersQueryKey();
  const query = useQuery<Order[], Error, TData>({
    queryKey,
    queryFn: () => apiFetch<Order[]>("/api/orders"),
    ...options?.query,
  }) as UseQueryResult<TData, Error> & { queryKey: QueryKey };
  query.queryKey = queryKey;
  return query;
}

export function useGetOrder<TData = Order>(
  id: number,
  options?: { query?: UseQueryOptions<Order, Error, TData> },
): UseQueryResult<TData, Error> & { queryKey: QueryKey } {
  const queryKey = getGetOrderQueryKey(id);
  const query = useQuery<Order, Error, TData>({
    queryKey,
    queryFn: () => apiFetch<Order>(`/api/orders/${id}`),
    enabled: !!id,
    ...options?.query,
  }) as UseQueryResult<TData, Error> & { queryKey: QueryKey };
  query.queryKey = queryKey;
  return query;
}

export function useCreateOrder<TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Order, Error, { data: CreateOrderBody }, TContext> },
): UseMutationResult<Order, Error, { data: CreateOrderBody }, TContext> {
  return useMutation<Order, Error, { data: CreateOrderBody }, TContext>({
    mutationFn: ({ data }) =>
      apiFetch<Order>("/api/orders", { method: "POST", body: JSON.stringify(data) }),
    ...options?.mutation,
  });
}

// ─── Store Summary ────────────────────────────────────────────────────────────

export function useGetStoreSummary<TData = StoreSummary>(
  options?: { query?: UseQueryOptions<StoreSummary, Error, TData> },
): UseQueryResult<TData, Error> & { queryKey: QueryKey } {
  const queryKey = getGetStoreSummaryQueryKey();
  const query = useQuery<StoreSummary, Error, TData>({
    queryKey,
    queryFn: () => apiFetch<StoreSummary>("/api/store/summary"),
    ...options?.query,
  }) as UseQueryResult<TData, Error> & { queryKey: QueryKey };
  query.queryKey = queryKey;
  return query;
}
