import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Filter, Search, ChevronRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useCart } from '../context/CartContext';
import './Store.css';

import rudrakshaImg from '../assets/store/rudraksha.png';
import lingamImg from '../assets/store/shiva_lingam.png';
import vibhutiImg from '../assets/store/vibhuti.png';
import malaImg from '../assets/store/spatika_mala.png';
import bookImg from '../assets/store/shiva_stotram.png';
import utensilsImg from '../assets/store/copper_utensils.png';

// Fallback image map for existing assets
const imageMap = {
  'Natural 5 Mukhi Rudraksha': rudrakshaImg,
  'Brass Shiva Lingam Idol': lingamImg,
  'Premium Vibhuti (Sacred Ash)': vibhutiImg,
  'Spatika Mala (Quartz)': malaImg,
  'Shiva Tandava Stotram Book': bookImg,
  'Copper Panchapatra Set': utensilsImg
};

const Store = () => {
  const { siteContent } = useSite();
  const { addToCart, cartCount, cartItems, updateQuantity } = useCart();
  const products = siteContent.store?.products || [];
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const parsePrice = (p) => {
    if (typeof p === 'number') return p;
    return parseInt(p.replace(/[^0-9]/g, '')) || 0;
  };

  const filteredProducts = products.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getItemCount = (id) => {
    const item = cartItems.find(item => item.id === id);
    return item ? item.quantity : 0;
  };

  return (
    <div className="store-page section-padding">
      <div className="container">
        <div className="store-header">
          <div>
            <h1 className="gold-text">Spiritual <span className="white-text">Store</span></h1>
            <p>Authentic spiritual items blessed at the Mahadev Mandir</p>
          </div>
          <Link to="/cart" className="cart-status glass-morphism">
            <ShoppingBag />
            <span className="cart-count">{cartCount} Items</span>
          </Link>
        </div>

        <div className="store-layout">
          <aside className="store-sidebar">
            <div className="search-box glass-morphism">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-section">
              <h3>Categories</h3>
              <div className="filter-list">
                {categories.map(cat => (
                  <button 
                    key={cat} 
                    className={`filter-btn ${filter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                  >
                    {cat} <ChevronRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="product-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card glass-morphism">
                <div className="product-img-box">
                  <img 
                    src={product.img || imageMap[product.name] || 'https://images.unsplash.com/photo-1609130767011-0672418837bc?auto=format&fit=crop&q=80&w=300'} 
                    alt={product.name} 
                    className="product-image" 
                  />
                </div>
                <div className="product-info">
                  <span className="category-tag">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="rating">
                    <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                    <span>{product.rating || '4.5'}</span>
                  </div>
                  <div className="product-footer">
                    <span className="price">{typeof product.price === 'number' ? `₹${product.price}` : product.price}</span>
                    {getItemCount(product.id) === 0 ? (
                      <button className="add-cart-btn" onClick={() => addToCart({ ...product, price: parsePrice(product.price) })}>
                        Add to Cart
                      </button>
                    ) : (
                      <div className="quantity-toggle store-toggle">
                        <button onClick={() => updateQuantity(product.id, -1)}>-</button>
                        <span>{getItemCount(product.id)}</span>
                        <button onClick={() => updateQuantity(product.id, 1)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Store;
