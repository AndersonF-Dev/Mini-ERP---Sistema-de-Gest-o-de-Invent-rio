import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { ProductProvider } from "./context/ProductProvider";

import { GlobalStyle } from "./styles/global";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ProductProvider>
      <GlobalStyle />
      <App />
    </ProductProvider>
  </React.StrictMode>
);