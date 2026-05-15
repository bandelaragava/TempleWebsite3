import React from 'react';
import { Users, MessageSquare, Share2, Heart } from 'lucide-react';
import './Community.css';

const Community = () => {
  return (
    <div className="community-page section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">Devotee <span className="white-text">Community</span></h1>
          <p>Connect with fellow devotees and share your spiritual journey</p>
        </div>

        <div className="community-grid">
          <div className="community-main">
            {[1, 2].map(i => (
              <div key={i} className="post-card glass-morphism">
                <div className="post-header">
                  <div className="post-avatar">🔱</div>
                  <div className="post-meta">
                    <h4>Devotee {i}</h4>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <p className="post-content">Feeling truly blessed after today's morning Aarti at the Shiva Shakti Mandir. The energy was incredible. Om Namah Shivaya! 🙏</p>
                <div className="post-actions">
                  <button><Heart size={18} /> Like</button>
                  <button><MessageSquare size={18} /> Comment</button>
                  <button><Share2 size={18} /> Share</button>
                </div>
              </div>
            ))}
          </div>
          
          <aside className="community-sidebar">
            <div className="join-card glass-morphism">
              <h3>Join the Conversation</h3>
              <p>Share your experiences and connect with thousands of devotees worldwide.</p>
              <button className="btn-primary full-width">Post an Update</button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Community;
