import { useState } from 'react';
import { Header } from '../../components/Header/Header';
import { ProductsGrid } from '../../components/ProductGrid/ProductsGrid';

export const CatalogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <Header onSearch={setSearchQuery} />
      <main style={{ maxWidth: 1300, margin: '0 auto', padding: '40px 0' }}>
        <ProductsGrid searchQuery={searchQuery} />
      </main>
    </>
  );
};
