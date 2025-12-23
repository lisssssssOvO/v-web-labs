import { Routes, Route } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage/CatalogPage";
import { CartPage } from "./pages/Cart/CartPage";
import { LikedPage } from "./pages/Liked/LikedPage";

export const App = () => (
  <Routes>
    <Route path="/" element={<CatalogPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/liked" element={<LikedPage />} />
  </Routes>
);
