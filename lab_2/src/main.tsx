import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { CartProvider } from "./cart/cart.provider";
import { LikedProvider } from "./liked/liked.provider";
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
