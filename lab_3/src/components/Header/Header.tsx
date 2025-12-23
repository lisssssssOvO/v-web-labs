import { useState, ChangeEvent } from 'react';
import { useCart } from '../../context/CartContext';
import { useLiked } from '../../context/LikedContext';
import './Header.css';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export const Header = ({ onSearch }: HeaderProps) => {
  const { items } = useCart();
  const { likes } = useLiked();
  const [searchQuery, setSearchQuery] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) onSearch(value);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a className="icon-btn home-btn" href="/">
          <img src="/clothes.svg" alt="Home" />
        </a>

        <div className="search-container">
          <input
            id="search"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={handleChange}
          />
        </div>

        <div className="header-right">
          <a className="icon-btn favorite-btn" href="/liked">
            <img src="/like.svg" alt="Liked" />
            {likes.length > 0 && <span className="favorite-count">{likes.length}</span>}
          </a>

          <a className="icon-btn cart-btn" href="/cart">
            <img src="/cart.svg" alt="Cart" />
            {items.length > 0 && <span className="cart-count">{items.length}</span>}
          </a>
        </div>
      </div>
    </header>
  );
};
