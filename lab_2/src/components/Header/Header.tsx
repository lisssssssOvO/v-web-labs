
import { useCart } from '../../cart/cart.hook';
import { useLiked } from '../../liked/liked.hook';
import './Header.css'
export const Header = () => {
  const { items } = useCart();
  const { likes } = useLiked();

  return (
    <header className="header">
      <div className="header-container">
        <a className="icon-btn home-btn" href="/">
        <img src="/clothes.svg" alt="" />
        </a>

        <div className="search-container">
          
          <input id="search" placeholder="Поиск товаров..." />
        </div>

        <div className="header-right">
          <a className="icon-btn favorite-btn" href="/liked">
          <img src="/like.svg" alt="" />
            {likes.length > 0 && (
              <span className="favorite-count">{likes.length}</span>
            )}
          </a>

          <a className="icon-btn cart-btn" href="/cart">
            <img src="/cart.svg" alt="" />
            {items.length > 0 && (
              <span className="cart-count">{items.length}</span>
            )}
          </a>
        </div>
      </div>
    </header>
  );
};
