import { useState } from "react";
import type { Product } from "../../types/productTypes";
import { useProducts } from "../../context/useProducts";

import * as S from "./StyleProductCard";

interface Props {
  product: Product;
}

export function ProductCard({
  product,
}: Props) {
  const {
    deleteProduct,
    updateProduct,
  } = useProducts();

  const [editing, setEditing] =
    useState(false);

  const [price, setPrice] = useState(
    product.price
  );

  const [stock, setStock] = useState(
    product.stock
  );

  function handleSave() {
    updateProduct({
      ...product,
      price,
      stock,
    });

    setEditing(false);
  }

  return (
    <S.Card lowStock={stock < 5}>
      <img
        src={product.image}
        alt={product.title}
      />

      <h2>{product.title}</h2>

      <p>Categoria: {product.category}</p>

      {editing ? (
        <>
          <input
            type="number"
            value={price}
            onChange={(e) =>
              setPrice(Number(e.target.value))
            }
          />

          <input
            type="number"
            value={stock}
            onChange={(e) =>
              setStock(Number(e.target.value))
            }
          />

          <button onClick={handleSave}>
            Salvar
          </button>
        </>
      ) : (
        <>
          <p>
            Preço: R$ {price.toFixed(2)}
          </p>

          <p>Estoque: {stock}</p>
        </>
      )}

      {stock < 5 && (
        <span>⚠ Baixo estoque</span>
      )}

      <S.Actions>
        <button
          onClick={() =>
            setEditing(!editing)
          }
        >
          Editar
        </button>

        <button
          onClick={() =>
            deleteProduct(product.id)
          }
        >
          Excluir
        </button>
      </S.Actions>
    </S.Card>
  );
}