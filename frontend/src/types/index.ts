export interface User {
  id: number;
  name: string;
  email: string;
  cpf?: string;
  endereco?: string;
  created_at: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  user_id: number;
  user_name?: string;
  created_at: string;
  updated_at: string;
}

export interface ProductResponse {
  message: string;
  product: Product;
}

export interface ProductsListResponse {
  products: Product[];
  total: number;
}
