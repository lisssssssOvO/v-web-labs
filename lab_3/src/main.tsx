import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { CartProvider } from "./context/CartContext";
import { LikedProvider } from "./context/LikedContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CartProvider>
      <LikedProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </LikedProvider>
    </CartProvider>
  </React.StrictMode>
);
