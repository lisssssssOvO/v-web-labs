import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { MobileNav } from "../../components/MobileNav/MobileNav";
import { ProductsGrid } from "../../components/ProductGrid/ProductsGrid";
import "./CatalogPage.css";

export const CatalogPage = () => (
  <>
    <Header />
    <main className="catalog-main-desktop">
      <section className="hero">
        <h1 className="catalog-title">Новая коллекция</h1>
        <p className="catalog-subtitle">Лучшие модели этого сезона</p>
      </section>
      <ProductsGrid />
    </main>
    <Footer />
    <MobileNav />
  </>
);
