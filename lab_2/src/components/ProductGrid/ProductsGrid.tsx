import { ProductCard } from '../ProductCard/ProductCard';
import { products } from './../../data/products'
import './ProductGrid.css'
export const ProductsGrid = () => (
  <div className="products-grid">
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
);
