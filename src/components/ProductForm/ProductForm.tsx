import { useState } from "react";

import { useProducts } from "../../context/useProducts";

import * as S from "./StyleProductForm";

export function ProductForm() {
  const { addProduct } = useProducts();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] =
    useState("");

  const [image, setImage] = useState("");

  function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const imageUrl =
      URL.createObjectURL(file);

    setImage(imageUrl);
  }

  function handleAddProduct() {
    if (
      !title ||
      !price ||
      !stock ||
      !category
    ) {
      return;
    }

    addProduct({
      id: Date.now(),
      title,
      price: Number(price),
      stock: Number(stock),
      category,

      image:
        image ||
        "https://via.placeholder.com/300",
    });

    setTitle("");
    setPrice("");
    setStock("");
    setCategory("");
    setImage("");
  }

  return (
    <S.Container>
      <h2>Adicionar Produto</h2>

      <input
        type="text"
        placeholder="Nome do produto"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Preço"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Quantidade em estoque"
        value={stock}
        onChange={(e) =>
          setStock(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Categoria"
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      {image && (
        <S.Preview>
          <img
            src={image}
            alt="Preview"
          />
        </S.Preview>
      )}

      <button onClick={handleAddProduct}>
        Adicionar Produto
      </button>
    </S.Container>
  );
}