import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h1>Your <span className="gold-text">Cart</span></h1>
            <Link to="/store" className="back-link"><ArrowLeft size={16} /> Continue Shopping</Link>
          </div>
          <div className="cart-empty glass-morphism text-center">
            <ShoppingBag size={64} className="empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Explore our spiritual store to find sacred items for your home.</p>
            <Link to="/store" className="btn-primary">Go to Store</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page section-padding">
      <div className="container">
        <div className="section-header">
          <h1>Your <span className="gold-text">Cart</span></h1>
          <Link to="/store" className="back-link"><ArrowLeft size={16} /> Continue Shopping</Link>
        </div>

        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item-card glass-morphism">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <span className="cart-item-cat">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-toggle">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary glass-morphism">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charges</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total Amount</span>
              <span>₹{cartTotal}</span>
            </div>
            <button className="btn-primary checkout-btn">Proceed to Checkout</button>
            <p className="secure-text">🔒 Secure Spiritual Transaction</p>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
