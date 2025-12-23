const searchInput = document.getElementById('search');
const productCards = document.querySelectorAll('.product-card');

searchInput.addEventListener('input', function () {
  const searchText = this.value.toLowerCase().trim();
  
  productCards.forEach(card => {
    const productName = card.getAttribute('data-name').toLowerCase();
    if (productName.includes(searchText)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

addToCartButtons.forEach(button => {
  button.addEventListener('click', function () {
    if (this.classList.contains('added')) {
      this.innerHTML = '<i class="fas fa-shopping-cart"></i> Добавить в корзину';
      this.classList.remove('added');
      cartItems = Math.max(0, cartItems - 1);
    } else {
      this.innerHTML = '<i class="fas fa-check"></i> В корзине';
      this.classList.add('added');
      cartItems++;
    }
    
    cartCount.textContent = cartItems;
    updateMobileCounters();
    
    cartCount.style.transform = 'scale(1.4)';
    setTimeout(() => {
      cartCount.style.transform = 'scale(1)';
    }, 300);
    
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 150);
  });
});

const favButtons = document.querySelectorAll('.product-fav-btn');
const favoriteCount = document.querySelector('.favorite-count');
const headerFavoriteBtn = document.querySelector('.favorite-btn');
let favoriteItems = 0;
const favorites = new Set();

favButtons.forEach(button => {
  button.addEventListener('click', function () {
    const icon = this.querySelector('i');
    const productId = this.getAttribute('data-id');
    
    if (this.classList.contains('active')) {
      icon.classList.remove('fas');
      icon.classList.add('far');
      this.classList.remove('active');
      favorites.delete(productId);
      favoriteItems--;
    } else {
      icon.classList.remove('far');
      icon.classList.add('fas');
      this.classList.add('active');
      favorites.add(productId);
      favoriteItems++;
      
      this.style.transform = 'scale(1.3)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 300);
    }
    
    favoriteCount.textContent = favoriteItems;
    updateMobileCounters();
    
    favoriteCount.style.transform = 'scale(1.4)';
    setTimeout(() => {
      favoriteCount.style.transform = 'scale(1)';
    }, 300);
  });
});

headerFavoriteBtn.addEventListener('click', () => {
  if (favoriteItems === 0) {
    showNotification('❤️', 'У вас пока нет избранных товаров');
  } else {
    showNotification('❤️', `В избранном: ${favoriteItems} товар(ов)`);
  }
});

document.querySelector('.home-btn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelector('.cart-btn').addEventListener('click', () => {
  if (cartItems === 0) {
    showNotification('🛒', 'Корзина пуста');
  } else {
    showNotification('🛒', `В корзине: ${cartItems} товар(ов)`);
  }
});

const cookieLink = document.querySelector('.cookie-link');
const cookieModal = document.getElementById('cookieModal');
const cookieAccept = document.querySelector('.cookie-accept');
const cookieReject = document.querySelector('.cookie-reject');

if (!localStorage.getItem('cookiesAccepted')) {
  setTimeout(() => {
    cookieModal.style.display = 'flex';
  }, 1500);
}

cookieLink.addEventListener('click', (e) => {
  e.preventDefault();
  cookieModal.style.display = 'flex';
});

cookieAccept.addEventListener('click', () => {
  cookieModal.style.display = 'none';
  localStorage.setItem('cookiesAccepted', 'true');
  showNotification('✅', 'Cookie приняты');
});

cookieReject.addEventListener('click', () => {
  cookieModal.style.display = 'none';
  localStorage.setItem('cookiesRejected', 'true');
  showNotification('❌', 'Cookie отклонены');
});

window.addEventListener('click', (e) => {
  if (e.target === cookieModal) {
    cookieModal.style.display = 'none';
  }
});

function updateMobileCounters() {
  document.querySelector('.favorite-count-mobile').textContent = favoriteItems;
  document.querySelector('.cart-count-mobile').textContent = cartItems;
}

document.querySelector('.home-btn-mobile').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showNotification('🏠', 'Переход на главную');
});

document.querySelector('.favorite-btn-mobile').addEventListener('click', () => {
  if (favoriteItems === 0) {
    showNotification('❤️', 'У вас пока нет избранных товаров');
  } else {
    showNotification('❤️', `В избранном: ${favoriteItems} товар(ов)`);
  }
});

document.querySelector('.cart-btn-mobile').addEventListener('click', () => {
  if (cartItems === 0) {
    showNotification('🛒', 'Корзина пуста');
  } else {
    showNotification('🛒', `В корзине: ${cartItems} товар(ов)`);
  }
});

function showNotification(emoji, text) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.innerHTML = `
    <span class="notification-emoji">${emoji}</span>
    <span class="notification-text">${text}</span>
  `;
  notification.style.cssText = `
    position: fixed;
    top: 30px;
    right: 30px;
    background: white;
    padding: 18px 24px;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
    color: #2d3748;
    z-index: 1001;
    animation: slideIn 0.4s cubic-bezier(0.4,0,0.2,1);
    border-left: 4px solid #667eea;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.4s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => notification.remove(), 400);
  }, 3000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideOut {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }
`;
document.head.appendChild(style);

updateMobileCounters();
console.log('🎉 Магазин загружен! Все товары на месте.');