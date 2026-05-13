import styled from "styled-components";

export const Container = styled.div`
  background: white;
  padding: 20px;
  border-radius: 10px;

  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-bottom: 30px;

  input {
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }

  button {
    background: #2563eb;
    color: white;

    padding: 12px;
    border-radius: 8px;

    font-weight: bold;
  }
`;

export const Preview = styled.div`
  width: 120px;
  height: 120px;

  border-radius: 10px;
  overflow: hidden;

  border: 1px solid #ddd;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;