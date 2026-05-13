import { useState } from "react";

import { useProducts } from "../context/useProducts";

import { ProductCard } from "../components/ProductCard/ProductCard";
import { SearchBar } from "../components/SearchBar/SearchBar";
import { ProductForm } from "../components/ProductForm/ProductForm";

export function Dashboard() {
  const { products, loading } =
    useProducts();

  const [search, setSearch] =
    useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  if (loading) {
    return <h1>Carregando...</h1>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Mini ERP</h1>

      <ProductForm />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}