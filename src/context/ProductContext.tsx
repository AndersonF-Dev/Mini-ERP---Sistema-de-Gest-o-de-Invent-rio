import { createContext } from "react";

import type { Product } from "../types/productTypes";

export interface ProductContextType {
  products: Product[];
  loading: boolean;
  addProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  updateProduct: (product: Product) => void;
}

export const ProductContext =
  createContext({} as ProductContextType);