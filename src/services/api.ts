import type { FakeStoreProduct } from "../types/fakeStoreTypes";

export async function getProducts(): Promise<FakeStoreProduct[]> {
  const response = await fetch(
    "https://fakestoreapi.com/products"
  );

  const data = await response.json();

  return data;
}