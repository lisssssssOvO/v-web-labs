import { useCart } from '../../context/CartContext';
import { useLiked } from '../../context/LikedContext';
import type { Product } from '../../data/product.types';

import './ProductCard.css'

interface ProductCardProps {
  product: Product;
  showQuantityInCart?: boolean; 
}

export const ProductCard = ({ product, showQuantityInCart }: ProductCardProps) => {
  const { addItem } = useCart();
  const { addToLiked, likes } = useLiked();

  const isLiked = likes.some((i) => i.id === product.id);

  return (
    <div className="product-card">
      <div className="product-image">
        {product.discount && (
          <div className="discount-badge">-{product.discount}%</div>
        )}

        <button
          className={`product-fav-btn ${isLiked ? "active" : ""}`}
          onClick={() => addToLiked(product)}
        >
          <img className='heart' src="/heart.svg" alt="" />
        </button>

        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="prices">
          <span className="current-price">{product.price} ₽</span>
          {product.oldPrice && (
            <span className="old-price">{product.oldPrice} ₽</span>
          )}
        </div>

        {showQuantityInCart && 'Количество: ' + ('quantity' in product ? product.quantity : 1)}

        <button
          className="add-to-cart-btn"
          onClick={() => addItem(product)}
        >
          <i className="fas fa-shopping-cart" />
          В корзину
        </button>
      </div>
    </div>
  );
};
