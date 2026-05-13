import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --background: #f5f7fa;
    --white: #ffffff;

    --text: #1f2937;
    --text-light: #6b7280;

    --primary: #2563eb;
    --danger: #ef4444;

    --border: #d1d5db;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    background: var(--background);
    color: var(--text);

    min-height: 100vh;
  }

  button,
  input {
    font-family: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    transition: 0.2s;
  }

  button:hover {
    opacity: 0.9;
  }

  input {
    outline: none;
  }

  img {
    max-width: 100%;
    display: block;
  }
`;