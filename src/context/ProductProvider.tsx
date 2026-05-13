import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { ProductContext } from "./ProductContext";

import type { Product } from "../types/productTypes";

import { getProducts } from "../services/api";

export const ProductProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [products, setProducts] = useState<
    Product[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts();

      const formattedProducts: Product[] =
        data.map((product) => ({
          id: product.id,
          title: product.title,
          price: product.price,
          category: product.category,
          image: product.image,
          stock:
            Math.floor(Math.random() * 10) + 1,
        }));

      setProducts(formattedProducts);
      setLoading(false);
    }

    loadProducts();
  }, []);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  const updateProduct = (
    updatedProduct: Product
  ) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        addProduct,
        deleteProduct,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};