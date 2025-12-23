import { ProductCard } from '../ProductCard/ProductCard';
import { products } from '../../data/products';
import { Product } from '../../data/product.types';
import './ProductGrid.css';

interface ProductsGridProps {
  searchQuery: string;
}

export const ProductsGrid = ({ searchQuery }: ProductsGridProps) => {
  const filteredProducts = products.filter(
    (p: Product) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
  );

  return (
    <div className="products-grid">
      {filteredProducts.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};
