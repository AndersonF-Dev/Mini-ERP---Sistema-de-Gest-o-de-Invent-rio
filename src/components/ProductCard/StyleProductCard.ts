import styled from "styled-components";

interface CardProps {
  lowStock: boolean;
}

export const Card = styled.div<CardProps>`
  background: white;
  padding: 20px;
  border-radius: 10px;

  border: ${({ lowStock }) =>
    lowStock
      ? "2px solid red"
      : "1px solid #ddd"};

  display: flex;
  flex-direction: column;
  gap: 10px;

  img {
    width: 100%;
    height: 200px;
    object-fit: contain;
  }

  h2 {
    font-size: 18px;
  }

  button {
    border: none;
    padding: 10px;
    cursor: pointer;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 10px;
`;