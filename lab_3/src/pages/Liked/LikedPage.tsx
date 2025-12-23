
import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import { MobileNav } from '../../components/MobileNav/MobileNav';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useLiked } from '../../context/LikedContext';

export const LikedPage = () => {
  const { likes } = useLiked();
  const isEmpty = likes.length === 0;
  return (
    <>
      <Header />
      <main style={{ maxWidth: 1300, margin: '0 auto', padding: '40px 0' }}>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 30 }}>Избранное</h1>
        {isEmpty ? (
          <div style={{ textAlign: 'center', color: '#bbb', fontSize: '1.2rem', marginTop: 60 }}>
            Нет понравившихся товаров
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px 36px', marginBottom: 50 }}>
            {likes.map(product => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
