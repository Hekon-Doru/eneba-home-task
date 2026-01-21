export interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  discount_percent: number;
  final_price: number;
  region: string;
  platform: string;
  image_url?: string;
  cashback_percent: number;
  wishlist_count: number;
  created_at?: string;
}

export interface ProductsResponse {
  data: Product[];
  pagination: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
}
