
import { useCart } from '../../context/CartContext';
import { useLiked } from '../../context/LikedContext';
import './MobileNav.css'
export const MobileNav = () => {
  const { items } = useCart();
  const { likes } = useLiked();

  return (
    <nav className="mobile-nav">
      <a className="mobile-nav-btn" href="/">
        <i className="fas fa-home" />
        Главная
      </a>

      <a className="mobile-nav-btn favorite-btn-mobile" href="/liked">
        <i className="fas fa-heart" />
        Избранное
        {likes.length > 0 && (
          <span className="mobile-count">{likes.length}</span>
        )}
      </a>

      <a className="mobile-nav-btn cart-btn-mobile" href="/cart">
        <i className="fas fa-shopping-cart" />
        Корзина
        {items.length > 0 && (
          <span className="mobile-count">{items.length}</span>
        )}
      </a>
    </nav>
  );
};
