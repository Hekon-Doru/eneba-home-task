import { useState, useEffect } from 'react';
import type { Product, ProductsResponse } from '../types/product';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

interface UseProductsOptions {
  search?: string;
  region?: string;
  platform?: string;
  perPage?: number;
}

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  currentPage: number;
  lastPage: number;
}

export function useProducts(options: UseProductsOptions = {}): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (options.search) params.append('search', options.search);
        if (options.region) params.append('region', options.region);
        if (options.platform) params.append('platform', options.platform);
        if (options.perPage) params.append('per_page', String(options.perPage));

        const url = `${API_BASE}/products?${params.toString()}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.statusText}`);
        }

        const data: ProductsResponse = await response.json();
        setProducts(data.data);
        setTotal(data.pagination.total);
        setCurrentPage(data.pagination.current_page);
        setLastPage(data.pagination.last_page);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [options.search, options.region, options.platform, options.perPage]);

  return { products, loading, error, total, currentPage, lastPage };
}
