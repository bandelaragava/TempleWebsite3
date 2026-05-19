import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSite } from '../context/SiteContext';
import { 
  LayoutDashboard, Users, Heart, ShoppingBag, Calendar, Settings, 
  Bell, LogOut, Search, MoreVertical, Plus, Filter, Download, 
  X, CheckCircle, FileText, Music, Eye, MessageSquare, Phone, Camera, ArrowLeft, Menu
} from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showLogout, setShowLogout]     = useState(false);
  const [showNotifs, setShowNotifs]     = useState(false);
  const [toast, setToast]               = useState(null);
  const notifRef                        = useRef(null);
  const { siteContent, applySection }  = useSite();
  const [localContent, setLocalContent] = useState(siteContent);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setIsMobileOpen(false);
  };

  const updateSection = (sectionKey, updatedValues) => {
    setLocalContent(prev => {
      const isArray = Array.isArray(prev[sectionKey]);
      return {
        ...prev,
        [sectionKey]: isArray ? updatedValues : { ...prev[sectionKey], ...updatedValues }
      };
    });
  };

  const addItem = (sectionKey, listKey, item) => {
    setLocalContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: [...(prev[sectionKey][listKey] || []), { ...item, id: Date.now() }]
      }
    }));
  };

  const removeItem = (sectionKey, listKey, id) => {
    setLocalContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: prev[sectionKey][listKey].filter(item => item.id !== id)
      }
    }));
  };

  const updateItem = (sectionKey, listKey, id, updatedItem) => {
    setLocalContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: prev[sectionKey][listKey].map(item => item.id === id ? { ...item, ...updatedItem } : item)
      }
    }));
  };

  const handleApplyChanges = (sectionKey) => {
    applySection(sectionKey, localContent[sectionKey]);
    notify(`Changes applied for ${sectionKey}!`);
  };

  const renderApplyButton = (sectionKey) => {
    const hasChanges = JSON.stringify(localContent[sectionKey]) !== JSON.stringify(siteContent[sectionKey]);
    if (!hasChanges) return null;
    return (
      <button className="btn-primary sm" style={{ marginLeft: '15px' }} onClick={() => handleApplyChanges(sectionKey)}>
        <CheckCircle size={16} /> Apply Changes
      </button>
    );
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // States for dynamic data (Users/Bookings - could also move to a context but keeping here for now as requested)
  const [globalSearch, setGlobalSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  
  // Modals
  const [showItemModal, setShowItemModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'product', 'seva', 'festival', 'track', 'donation'
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, type: '', id: null });

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const [bookingsData, setBookingsData] = useState([
    { id: '#BK-9045', user: 'Rajesh Kumar', seva: 'Rudrabhishekam', date: 'May 15, 2026', status: 'Confirmed', amount: '₹1,116' },
    { id: '#BK-9046', user: 'Sneha Sharma', seva: 'Bilva Archana', date: 'May 16, 2026', status: 'Pending', amount: '₹501' },
    { id: '#BK-9047', user: 'Amit Patel', seva: 'Rudrabhishekam', date: 'May 15, 2026', status: 'Confirmed', amount: '₹1,116' },
    { id: '#BK-9048', user: 'Vijay Singh', seva: 'Deepa Seva', date: 'May 17, 2026', status: 'Confirmed', amount: '₹251' }
  ]);

  const [usersData, setUsersData] = useState([
    { id: '#USR-5001', name: 'Devotee 1', email: 'devotee1@example.com', lastVisit: 'Yesterday', sevas: 12 },
    { id: '#USR-5002', name: 'Devotee 2', email: 'devotee2@example.com', lastVisit: 'Today', sevas: 5 },
    { id: '#USR-5003', name: 'Devotee 3', email: 'devotee3@example.com', lastVisit: '2 days ago', sevas: 8 }
  ]);

  const stats = [
    { label: 'Total Bookings', value: bookingsData.length + 1241, icon: <Calendar size={20} />, color: '#FF9933' },
    { label: 'Donations (Month)', value: localContent.donations.totalReceived, icon: <Heart size={20} />, color: '#FF4500' },
    { label: 'Store Products', value: localContent.store.products.length, icon: <ShoppingBag size={20} />, color: '#D4AF37' },
    { label: 'Active Devotees', value: usersData.length + 12497, icon: <Users size={20} />, color: '#4CAF50' }
  ];

  const filteredProducts = useMemo(() => {
    const products = localContent.store.products || [];
    if (!globalSearch.trim()) return products;
    const q = globalSearch.toLowerCase();
    return products.filter(p => 
      (p.name && p.name.toLowerCase().includes(q)) || 
      (p.category && p.category.toLowerCase().includes(q))
    );
  }, [localContent.store.products, globalSearch]);

  const filteredDonations = useMemo(() => {
    const options = localContent.donations.options || [];
    if (!globalSearch.trim()) return options;
    const q = globalSearch.toLowerCase();
    return options.filter(o => 
      (o.label && o.label.toLowerCase().includes(q)) || 
      (o.description && o.description.toLowerCase().includes(q))
    );
  }, [localContent.donations.options, globalSearch]);

  const filteredPlaylist = useMemo(() => {
    const playlist = localContent.playlist || [];
    if (!globalSearch.trim()) return playlist;
    const q = globalSearch.toLowerCase();
    return playlist.filter(t => 
      (t.title && t.title.toLowerCase().includes(q)) || 
      (t.artist && t.artist.toLowerCase().includes(q))
    );
  }, [localContent.playlist, globalSearch]);

  const filteredFestivals = useMemo(() => {
    const festivals = localContent.festivals || [];
    if (!globalSearch.trim()) return festivals;
    const q = globalSearch.toLowerCase();
    return festivals.filter(f => 
      (f.name && f.name.toLowerCase().includes(q)) || 
      (f.description && f.description.toLowerCase().includes(q))
    );
  }, [localContent.festivals, globalSearch]);

  const filteredCameras = useMemo(() => {
    const cameras = localContent.darshan.cameras || [];
    if (!globalSearch.trim()) return cameras;
    const q = globalSearch.toLowerCase();
    return cameras.filter(c => 
      (c.name && c.name.toLowerCase().includes(q)) || 
      (c.location && c.location.toLowerCase().includes(q))
    );
  }, [localContent.darshan.cameras, globalSearch]);

  const filteredSevas = useMemo(() => {
    const sevas = localContent.sevas || [];
    if (!globalSearch.trim()) return sevas;
    const q = globalSearch.toLowerCase();
    return sevas.filter(s => 
      (s.name && s.name.toLowerCase().includes(q)) || 
      (s.description && s.description.toLowerCase().includes(q))
    );
  }, [localContent.sevas, globalSearch]);

  const filteredProblems = useMemo(() => {
    const problems = localContent.aiGuide.problems || [];
    if (!globalSearch.trim()) return problems;
    const q = globalSearch.toLowerCase();
    return problems.filter(p => 
      (p.label && p.label.toLowerCase().includes(q)) || 
      (p.remedy && p.remedy.toLowerCase().includes(q))
    );
  }, [localContent.aiGuide.problems, globalSearch]);

  const filteredBookings = useMemo(() => {
    if (!globalSearch.trim()) return bookingsData;
    const q = globalSearch.toLowerCase();
    return bookingsData.filter(b => 
      (b.user && b.user.toLowerCase().includes(q)) || 
      (b.seva && b.seva.toLowerCase().includes(q)) || 
      (b.id && b.id.toLowerCase().includes(q)) || 
      (b.status && b.status.toLowerCase().includes(q))
    );
  }, [bookingsData, globalSearch]);

  const filteredUsers = useMemo(() => {
    const query = userSearch.trim() || globalSearch.trim();
    if (!query) return usersData;
    const q = query.toLowerCase();
    return usersData.filter(u => 
      (u.name && u.name.toLowerCase().includes(q)) || 
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.id && u.id.toLowerCase().includes(q))
    );
  }, [usersData, userSearch, globalSearch]);

  const renderSearchQueryBanner = () => {
    if (!globalSearch.trim()) return null;
    return (
      <div className="search-filter-banner mb-20">
        <span>Showing results for search: <strong>"{globalSearch}"</strong></span>
        <button className="clear-search-btn" onClick={() => setGlobalSearch('')}>
          <X size={14} /> Clear Search
        </button>
      </div>
    );
  };

  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowItemModal(true);
  };

   const handleSaveItem = (e) => {
    e.preventDefault();
    
    let sectionKey = '';
    let listKey = null;

    if (modalType === 'product') { sectionKey = 'store'; listKey = 'products'; }
    else if (modalType === 'donation') { sectionKey = 'donations'; listKey = 'options'; }
    else if (modalType === 'problem') { sectionKey = 'aiGuide'; listKey = 'problems'; }
    else if (modalType === 'track') { sectionKey = 'playlist'; listKey = null; }
    else if (modalType === 'festival') { sectionKey = 'festivals'; listKey = null; }
    else if (modalType === 'seva') { sectionKey = 'sevas'; listKey = null; }
    else if (modalType === 'camera') { sectionKey = 'darshan'; listKey = 'cameras'; }

    if (editingItem) {
      if (listKey) {
        updateItem(sectionKey, listKey, editingItem.id, formData);
      } else {
        const newList = localContent[sectionKey].map(item => item.id === editingItem.id ? { ...item, ...formData } : item);
        updateSection(sectionKey, newList);
      }
      notify(`${modalType} updated!`);
    } else {
      if (listKey) {
        addItem(sectionKey, listKey, formData);
      } else {
        const newList = [...(localContent[sectionKey] || []), { ...formData, id: Date.now() }];
        updateSection(sectionKey, newList);
      }
      notify(`New ${modalType} added!`);
    }
    setShowItemModal(false);
  };

  const handleDeleteItem = (type, id) => {
    setDeleteConfirm({ show: true, type, id });
  };

  const executeDelete = () => {
    const { type, id } = deleteConfirm;
    if (type === 'product') removeItem('store', 'products', id);
    else if (type === 'donation') removeItem('donations', 'options', id);
    else if (type === 'problem') removeItem('aiGuide', 'problems', id);
    else if (type === 'camera') removeItem('darshan', 'cameras', id);
    else {
      const section = type === 'track' ? 'playlist' : type === 'festival' ? 'festivals' : 'sevas';
      const newList = (localContent[section] || []).filter(i => i.id !== id);
      updateSection(section, newList);
    }
    notify('Item deleted successfully.');
    setDeleteConfirm({ show: false, type: '', id: null });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="tab-content fade-in">
            {renderSearchQueryBanner()}
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card glass-morphism">
                  <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>{stat.icon}</div>
                  <div className="stat-info">
                    <span className="stat-label">{stat.label}</span>
                    <span className="stat-value">{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-grid-2 mt-30">
              <div className="table-card glass-morphism">
                <div className="card-header">
                  <h3>Recent Bookings</h3>
                  <button className="btn-secondary sm" onClick={() => setActiveTab('bookings')}>View All</button>
                </div>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Devotee</th>
                      <th>Seva</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center" style={{ padding: '20px', color: 'var(--text-dim)' }}>
                          No matching bookings found.
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.slice(0, 4).map(b => (
                        <tr key={b.id}>
                          <td>{b.id}</td>
                          <td>{b.user}</td>
                          <td>{b.seva}</td>
                          <td>{b.date}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="chart-placeholder-card glass-morphism">
                <h3>System Health</h3>
                <div className="dummy-chart">
                  <div className="bar" style={{ height: '80%' }}></div>
                  <div className="bar" style={{ height: '90%' }}></div>
                  <div className="bar" style={{ height: '85%' }}></div>
                  <div className="bar" style={{ height: '95%' }}></div>
                  <div className="bar" style={{ height: '88%' }}></div>
                </div>
                <p className="text-center mt-20">All systems operational 🙏</p>
              </div>
            </div>
          </div>
        );

      case 'bookings':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <h2>All Seva Bookings</h2>
            </div>
            {renderSearchQueryBanner()}
            <div className="table-card glass-morphism mt-20">
              <table className="admin-table">
                <thead>
                  <tr><th>Booking ID</th><th>Devotee</th><th>Seva</th><th>Date</th><th>Status</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center" style={{ padding: '20px', color: 'var(--text-dim)' }}>
                        No bookings match your search query.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map(b => (
                      <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.user}</td>
                        <td>{b.seva}</td>
                        <td>{b.date}</td>
                        <td>
                          <span className={`tag ${b.status.toLowerCase() === 'confirmed' ? 'status-confirmed' : 'status-pending'}`}>
                            {b.status}
                          </span>
                        </td>
                        <td>{b.amount}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'store':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Spiritual Store Management</h2>
                {renderApplyButton('store')}
              </div>
              <button className="btn-primary sm" onClick={() => handleOpenModal('product')}><Plus size={16} /> Add Product</button>
            </div>
            {renderSearchQueryBanner()}
            {filteredProducts.length === 0 ? (
              <div className="no-results-card glass-morphism text-center p-40">
                <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                <p>No products match your search query.</p>
              </div>
            ) : (
              <div className="product-admin-grid mt-20">
                {filteredProducts.map(p => (
                  <div key={p.id} className="admin-item-card glass-morphism">
                    <div className="item-info">
                      <h4>{p.name}</h4>
                      <p>Stock: {p.stock} | Price: {p.price}</p>
                      <span className="tag">{p.category}</span>
                    </div>
                    <div className="item-actions">
                      <button className="btn-secondary sm" onClick={() => handleOpenModal('product', p)}>Edit</button>
                      <button className="btn-danger sm" onClick={() => handleDeleteItem('product', p.id)}><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'donations':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Donation Options</h2>
                {renderApplyButton('donations')}
              </div>
              <button className="btn-primary sm" onClick={() => handleOpenModal('donation')}><Plus size={16} /> Add Option</button>
            </div>
            {renderSearchQueryBanner()}
            <div className="settings-options mt-20">
              <div className="table-card glass-morphism" style={{padding: '20px', marginBottom: '20px'}}>
                <h3>Financial Summary</h3>
                <p>Total Received: <strong>{localContent.donations.totalReceived}</strong></p>
                <div style={{display:'flex', gap:'10px', marginTop:'10px'}}>
                  <input 
                    type="text" 
                    value={localContent.donations.totalReceived} 
                    onChange={(e) => updateSection('donations', { totalReceived: e.target.value })}
                    className="admin-input"
                  />
                  <button className="btn-secondary sm">Update Total</button>
                </div>
              </div>
              {filteredDonations.length === 0 ? (
                <div className="no-results-card glass-morphism text-center p-40">
                  <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                  <p>No donation options match your search query.</p>
                </div>
              ) : (
                <div className="grid">
                  {filteredDonations.map(opt => (
                    <div key={opt.id} className="admin-item-card glass-morphism">
                      <h4>{opt.label}</h4>
                      <p>{opt.description}</p>
                      <div className="item-actions mt-10">
                        <button className="btn-secondary sm" onClick={() => handleOpenModal('donation', opt)}>Edit</button>
                        <button className="btn-danger sm" onClick={() => handleDeleteItem('donation', opt.id)}><X size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 'playlist':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Spiritual Playlist</h2>
                {renderApplyButton('playlist')}
              </div>
              <button className="btn-primary sm" onClick={() => handleOpenModal('track')}><Plus size={16} /> Add Track</button>
            </div>
            {renderSearchQueryBanner()}
            <div className="table-card glass-morphism mt-20">
              <table className="admin-table">
                <thead>
                  <tr><th>Title</th><th>Artist</th><th>Duration</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filteredPlaylist.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center" style={{ padding: '20px', color: 'var(--text-dim)' }}>
                        No tracks match your search query.
                      </td>
                    </tr>
                  ) : (
                    filteredPlaylist.map(track => (
                      <tr key={track.id}>
                        <td>{track.title}</td>
                        <td>{track.artist}</td>
                        <td>{track.duration}</td>
                        <td>
                          <button className="icon-btn sm" onClick={() => handleOpenModal('track', track)}><FileText size={16} /></button>
                          <button className="icon-btn sm danger" onClick={() => handleDeleteItem('track', track.id)}><X size={16} /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'festivals':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Festival Calendar</h2>
                {renderApplyButton('festivals')}
              </div>
              <button className="btn-primary sm" onClick={() => handleOpenModal('festival')}><Plus size={16} /> Add Festival</button>
            </div>
            {renderSearchQueryBanner()}
            {filteredFestivals.length === 0 ? (
              <div className="no-results-card glass-morphism text-center p-40">
                <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                <p>No festivals match your search query.</p>
              </div>
            ) : (
              <div className="grid mt-20">
                {filteredFestivals.map(fest => (
                  <div key={fest.id} className="admin-item-card glass-morphism">
                    <h4>{fest.name}</h4>
                    <p className="gold-text">{fest.date}</p>
                    <p>{fest.description}</p>
                    <div className="item-actions mt-10">
                      <button className="btn-secondary sm" onClick={() => handleOpenModal('festival', fest)}>Edit</button>
                      <button className="btn-danger sm" onClick={() => handleDeleteItem('festival', fest.id)}><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'darshan':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Darshan & Timings</h2>
                {renderApplyButton('darshan')}
              </div>
            </div>
            {renderSearchQueryBanner()}
            <div className="settings-options mt-20">
              <div className="table-card glass-morphism" style={{padding: '20px'}}>
                <h3>Darshan Timings</h3>
                <div className="admin-form-group">
                  <label>Morning Darshan</label>
                  <input type="text" value={localContent.darshan.morningDarshan} onChange={e => updateSection('darshan', { morningDarshan: e.target.value })} className="admin-input" />
                </div>
                <div className="admin-form-group">
                  <label>Evening Darshan</label>
                  <input type="text" value={localContent.darshan.eveningDarshan} onChange={e => updateSection('darshan', { eveningDarshan: e.target.value })} className="admin-input" />
                </div>
                <div className="admin-form-group">
                  <label>Live Stream URL</label>
                  <input type="text" value={localContent.darshan.liveStreamUrl} onChange={e => updateSection('darshan', { liveStreamUrl: e.target.value })} className="admin-input" />
                </div>
                <div className="admin-form-group">
                  <label>360° Tour URL</label>
                  <input type="text" value={localContent.darshan.tour360Url} onChange={e => updateSection('darshan', { tour360Url: e.target.value })} className="admin-input" />
                </div>
              </div>
            </div>

            <div className="content-header mt-30">
              <h3>Multi-Camera Angles</h3>
              <button className="btn-primary sm" onClick={() => handleOpenModal('camera')}><Plus size={16} /> Add Camera</button>
            </div>
            {filteredCameras.length === 0 ? (
              <div className="no-results-card glass-morphism text-center p-40">
                <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                <p>No camera angles match your search query.</p>
              </div>
            ) : (
              <div className="grid mt-10">
                {filteredCameras.map(cam => (
                  <div key={cam.id} className="admin-item-card glass-morphism">
                    <div style={{display:'flex', gap:'10px', alignItems:'center'}}>
                      <Camera size={20} />
                      <h4>{cam.name}</h4>
                    </div>
                    <p style={{fontSize:'0.85rem', color:'var(--text-dim)'}}>{cam.location}</p>
                    <div className="item-actions mt-10">
                      <button className="btn-secondary sm" onClick={() => handleOpenModal('camera', cam)}>Edit</button>
                      <button className="btn-danger sm" onClick={() => handleDeleteItem('camera', cam.id)}><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'sevas':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Seva List Management</h2>
                {renderApplyButton('sevas')}
              </div>
              <button className="btn-primary sm" onClick={() => handleOpenModal('seva')}><Plus size={16} /> Add Seva</button>
            </div>
            {renderSearchQueryBanner()}
            {filteredSevas.length === 0 ? (
              <div className="no-results-card glass-morphism text-center p-40">
                <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                <p>No sevas match your search query.</p>
              </div>
            ) : (
              <div className="grid mt-20">
                {filteredSevas.map(s => (
                  <div key={s.id} className="admin-item-card glass-morphism">
                    <h4>{s.name}</h4>
                    <p className="price">{s.price}</p>
                    <p>{s.description}</p>
                    <div className="item-actions mt-10">
                      <button className="btn-secondary sm" onClick={() => handleOpenModal('seva', s)}>Edit</button>
                      <button className="btn-danger sm" onClick={() => handleDeleteItem('seva', s.id)}><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'ai-guide':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>AI Shiva Guide Settings</h2>
                {renderApplyButton('aiGuide')}
              </div>
            </div>
            {renderSearchQueryBanner()}
            <div className="table-card glass-morphism mt-20" style={{padding:'20px'}}>
              <div className="admin-form-group">
                <label>System Prompt (Personality)</label>
                <textarea 
                  value={localContent.aiGuide.systemPrompt} 
                  onChange={e => updateSection('aiGuide', { systemPrompt: e.target.value })}
                  className="admin-input"
                  style={{minHeight: '120px'}}
                />
              </div>
              <div className="admin-form-group">
                <label>Welcome Message</label>
                <input 
                  type="text" 
                  value={localContent.aiGuide.welcomeMessage} 
                  onChange={e => updateSection('aiGuide', { welcomeMessage: e.target.value })}
                  className="admin-input"
                />
              </div>
            </div>

            <div className="content-header mt-30">
              <h3>Problem Remedies</h3>
              <button className="btn-primary sm" onClick={() => handleOpenModal('problem')}><Plus size={16} /> Add Problem</button>
            </div>
            {filteredProblems.length === 0 ? (
              <div className="no-results-card glass-morphism text-center p-40">
                <Search size={40} style={{ color: 'var(--text-gold)', marginBottom: '15px', opacity: 0.6 }} />
                <p>No problem remedies match your search query.</p>
              </div>
            ) : (
              <div className="grid mt-10">
                {filteredProblems.map(p => (
                  <div key={p.id} className="admin-item-card glass-morphism">
                    <div style={{display:'flex', gap:'10px', alignItems:'center'}}>
                      <span style={{fontSize:'1.5rem'}}>{p.icon || '🕉️'}</span>
                      <h4>{p.label}</h4>
                    </div>
                    <p style={{fontSize:'0.85rem', color:'var(--text-dim)'}}>{p.remedy}</p>
                    <div className="item-actions mt-10">
                      <button className="btn-secondary sm" onClick={() => handleOpenModal('problem', p)}>Edit</button>
                      <button className="btn-danger sm" onClick={() => handleDeleteItem('problem', p.id)}><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <div style={{display:'flex', alignItems:'center'}}>
                <h2>Contact Information</h2>
                {renderApplyButton('contact')}
              </div>
            </div>
            {renderSearchQueryBanner()}
            <div className="table-card glass-morphism mt-20" style={{padding:'20px'}}>
              <div className="admin-form-group">
                <label>Temple Email</label>
                <input type="email" value={localContent.contact.email} onChange={e => updateSection('contact', { email: e.target.value })} className="admin-input" />
              </div>
              <div className="admin-form-group">
                <label>Phone Number</label>
                <input type="text" value={localContent.contact.phone} onChange={e => updateSection('contact', { phone: e.target.value })} className="admin-input" />
              </div>
              <div className="admin-form-group">
                <label>Physical Address</label>
                <textarea value={localContent.contact.address} onChange={e => updateSection('contact', { address: e.target.value })} className="admin-input" />
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="tab-content fade-in">
            <div className="content-header">
              <h2>Devotee Database</h2>
              <div className="search-bar">
                <Search size={18} />
                <input type="text" placeholder="Find devotee..." value={userSearch} onChange={e => setUserSearch(e.target.value)} />
              </div>
            </div>
            {renderSearchQueryBanner()}
            <div className="table-card glass-morphism mt-20">
               <table className="admin-table">
                <thead>
                  <tr><th>User ID</th><th>Name</th><th>Email</th><th>Last Visit</th><th>Total Sevas</th></tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center" style={{ padding: '20px', color: 'var(--text-dim)' }}>
                        No devotees match your search query.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map(u => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.lastVisit}</td>
                        <td>{u.sevas}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="admin-layout">
      {toast && (
        <div className="admin-toast glass-morphism">
          <CheckCircle size={16} /><span>{toast}</span>
          <button onClick={() => setToast(null)}><X size={13} /></button>
        </div>
      )}

      {/* Dynamic Item Modal */}
      {showItemModal && (
        <div className="acc-modal-backdrop" onClick={() => setShowItemModal(false)}>
          <div className="acc-modal glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="acc-modal-header">
              <h3>{editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}</h3>
              <button className="acc-modal-close" onClick={() => setShowItemModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveItem} style={{ padding: '20px' }}>
              {modalType === 'product' && (
                <>
                  <input type="text" placeholder="Product Name" required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Price (e.g. ₹500)" required value={formData.price || ''} onChange={e => setFormData({...formData, price: e.target.value})} className="admin-input mb-10" />
                  <input type="number" placeholder="Stock" required value={formData.stock || ''} onChange={e => setFormData({...formData, stock: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Category" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'camera' && (
                <>
                  <input type="text" placeholder="Camera Name (e.g. Main Sanctum)" required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Location (e.g. Front View)" required value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Stream URL (e.g. YouTube Embed)" required value={formData.url || ''} onChange={e => setFormData({...formData, url: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'seva' && (
                <>
                  <input type="text" placeholder="Seva Name" required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Price" required value={formData.price || ''} onChange={e => setFormData({...formData, price: e.target.value})} className="admin-input mb-10" />
                  <textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'festival' && (
                <>
                  <input type="text" placeholder="Festival Name" required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Date" required value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="admin-input mb-10" />
                  <textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'track' && (
                <>
                  <input type="text" placeholder="Track Title" required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Artist" value={formData.artist || ''} onChange={e => setFormData({...formData, artist: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Duration (e.g. 5:30)" value={formData.duration || ''} onChange={e => setFormData({...formData, duration: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Audio URL (e.g. MP3/WAV link)" value={formData.audioUrl || ''} onChange={e => setFormData({...formData, audioUrl: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'donation' && (
                <>
                  <input type="text" placeholder="Option Label" required value={formData.label || ''} onChange={e => setFormData({...formData, label: e.target.value})} className="admin-input mb-10" />
                  <textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              {modalType === 'problem' && (
                <>
                  <input type="text" placeholder="Problem Label (e.g. Stress)" required value={formData.label || ''} onChange={e => setFormData({...formData, label: e.target.value})} className="admin-input mb-10" />
                  <input type="text" placeholder="Icon (emoji)" value={formData.icon || ''} onChange={e => setFormData({...formData, icon: e.target.value})} className="admin-input mb-10" />
                  <textarea placeholder="Remedy / Solution" required value={formData.remedy || ''} onChange={e => setFormData({...formData, remedy: e.target.value})} className="admin-input mb-10" />
                </>
              )}
              <button className="btn-primary" style={{width:'100%'}}>Save {modalType}</button>
            </form>
          </div>
        </div>
      )}

      {isMobileOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsMobileOpen(false)} />
      )}

      <aside className={`admin-sidebar glass-morphism ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="dashboard-logo">
            <span className="logo-icon">🔱</span>
            <div className="logo-text">
              <span className="temple-name">SHIVA SHAKTI</span>
              <span className="temple-tag">Mahant Panel</span>
            </div>
          </div>
          <button className="sidebar-close-btn" onClick={() => setIsMobileOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <button className="dashboard-exit-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Back to Main Site
        </button>
        <nav className="admin-nav">
          <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabClick('overview')}>
            <LayoutDashboard size={18} /> Overview
          </button>
          <button className={`nav-item ${activeTab === 'store' ? 'active' : ''}`} onClick={() => handleTabClick('store')}>
            <ShoppingBag size={18} /> Spiritual Store
          </button>
          <button className={`nav-item ${activeTab === 'donations' ? 'active' : ''}`} onClick={() => handleTabClick('donations')}>
            <Heart size={18} /> E-Hundi
          </button>
          <button className={`nav-item ${activeTab === 'playlist' ? 'active' : ''}`} onClick={() => handleTabClick('playlist')}>
            <Music size={18} /> Playlist
          </button>
          <button className={`nav-item ${activeTab === 'festivals' ? 'active' : ''}`} onClick={() => handleTabClick('festivals')}>
            <Calendar size={18} /> Festivals
          </button>
          <button className={`nav-item ${activeTab === 'darshan' ? 'active' : ''}`} onClick={() => handleTabClick('darshan')}>
            <Eye size={18} /> Darshan
          </button>
          <button className={`nav-item ${activeTab === 'sevas' ? 'active' : ''}`} onClick={() => handleTabClick('sevas')}>
            <FileText size={18} /> Book Seva
          </button>
          <button className={`nav-item ${activeTab === 'ai-guide' ? 'active' : ''}`} onClick={() => handleTabClick('ai-guide')}>
            <MessageSquare size={18} /> AI Shiva Guide
          </button>
          <button className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => handleTabClick('contact')}>
            <Phone size={18} /> Contact
          </button>
          <button className={`nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => handleTabClick('users')}>
            <Users size={18} /> Devotees
          </button>
          <button className="nav-item logout mt-auto" onClick={() => { setShowLogout(true); setIsMobileOpen(false); }}>
            <LogOut size={18} /> Logout
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-header glass-morphism">
          <button className="menu-toggle-btn" onClick={() => setIsMobileOpen(true)}>
            <Menu size={24} />
          </button>
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Global search..." value={globalSearch} onChange={(e) => setGlobalSearch(e.target.value)} />
          </div>
          <div className="header-actions">
            <div className="notif-wrap" ref={notifRef}>
              <button className="icon-btn" onClick={() => setShowNotifs(v => !v)}>
                <Bell size={20} /><span className="badge">3</span>
              </button>
              {showNotifs && (
                <div className="notif-dropdown glass-morphism">
                  <h4>Notifications</h4>
                  <div className="notif-item"><CheckCircle size={14} className="notif-ok" /> New booking confirmed</div>
                  <div className="notif-item"><CheckCircle size={14} className="notif-ok" /> Donation received</div>
                  <button className="btn-secondary sm" style={{width:'100%',marginTop:'8px'}} onClick={() => setShowNotifs(false)}>Dismiss All</button>
                </div>
              )}
            </div>
            <div className="admin-profile-wrap" ref={profileMenuRef}>
              <button className="admin-profile-btn" onClick={() => setShowProfileMenu(v => !v)}>
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(auth?.name || 'Admin')}&background=FF9933&color=fff`} alt="Profile" />
                <span>{auth?.name || 'Mahant Ji'}</span>
              </button>
              {showProfileMenu && (
                <div className="profile-dropdown glass-morphism">
                  <div className="profile-dropdown-header">
                    <h4>{auth?.name || 'Mahant Ji'}</h4>
                    <p>System Administrator</p>
                  </div>
                  <div className="profile-dropdown-divider" />
                  <button className="profile-dropdown-item" onClick={() => { setActiveTab('overview'); setShowProfileMenu(false); }}>
                    <LayoutDashboard size={16} /> Overview
                  </button>
                  <button className="profile-dropdown-item" onClick={() => { navigate('/'); setShowProfileMenu(false); }}>
                    <ArrowLeft size={16} /> Main Website
                  </button>
                  <div className="profile-dropdown-divider" />
                  <button className="profile-dropdown-item logout-item" onClick={() => { setShowLogout(true); setShowProfileMenu(false); }}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="admin-content">{renderTabContent()}</div>
      </main>

      {/* Logout confirm */}
      {showLogout && (
        <div className="acc-modal-backdrop" onClick={() => setShowLogout(false)}>
          <div className="acc-modal glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="acc-modal-header">
              <LogOut size={22} />
              <h3>Confirm Admin Logout</h3>
              <button className="acc-modal-close" onClick={() => setShowLogout(false)}><X size={20} /></button>
            </div>
            <p style={{padding:'0 24px 8px',opacity:0.8}}>Are you sure you want to log out of the Admin Panel?</p>
            <div style={{display:'flex',gap:'12px',padding:'12px 24px 24px'}}>
              <button className="btn-primary" style={{flex:1}} onClick={() => { setShowLogout(false); logout(); navigate('/'); }}>Yes, Logout</button>
              <button className="btn-secondary" style={{flex:1}} onClick={() => setShowLogout(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm.show && (
        <div className="acc-modal-backdrop" onClick={() => setDeleteConfirm({ show: false, type: '', id: null })}>
          <div className="acc-modal glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="acc-modal-header">
              <X size={22} color="#ff4d4d" />
              <h3 style={{ color: '#ff4d4d' }}>Confirm Deletion</h3>
              <button className="acc-modal-close" onClick={() => setDeleteConfirm({ show: false, type: '', id: null })}><X size={20} /></button>
            </div>
            <p style={{padding:'20px 24px 8px',opacity:0.8}}>Are you sure you want to delete this {deleteConfirm.type}? This action cannot be undone.</p>
            <div style={{display:'flex',gap:'12px',padding:'20px 24px 24px'}}>
              <button className="btn-danger" style={{flex:1}} onClick={executeDelete}>Yes, Delete</button>
              <button className="btn-secondary" style={{flex:1}} onClick={() => setDeleteConfirm({ show: false, type: '', id: null })}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
