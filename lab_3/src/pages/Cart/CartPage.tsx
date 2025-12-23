import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { MobileNav } from '../../components/MobileNav/MobileNav';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useCart } from '../../context/CartContext';

export const CartPage = () => {
  const { items, clearCart } = useCart();
  const isEmpty = items.length === 0;

  return (
    <>
      <Header />
      <main style={{ maxWidth: 1300, margin: '0 auto', padding: '40px 0' }}>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 30 }}>Корзина</h1>

        {!isEmpty && (
          <div style={{ marginBottom: 20, textAlign: 'right' }}>
            <button
              onClick={clearCart}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ff4d4f',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Очистить корзину
            </button>
          </div>
        )}

        {isEmpty ? (
          <div
            style={{
              textAlign: 'center',
              color: '#bbb',
              fontSize: '1.2rem',
              marginTop: 60,
            }}
          >
            Ваша корзина пуста
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '40px 36px',
              marginBottom: 50,
            }}
          >
            {items.map((product) => (
              <ProductCard product={product} key={product.id} showQuantityInCart />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <MobileNav />
    </>
  );
};
