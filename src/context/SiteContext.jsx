import React, { createContext, useContext, useState, useEffect } from 'react';

const SiteContext = createContext();

export const useSite = () => useContext(SiteContext);

export const SiteProvider = ({ children }) => {
  const [siteContent, setSiteContent] = useState(() => {
    // Cleanup old versions to ensure removal
    ['site_content_v5', 'site_content_v6', 'site_content_v7', 'site_content_v8', 'site_content_v9', 'site_content_v10', 'site_content_v11', 'site_content_v12', 'site_content_v13', 'site_content_v14'].forEach(k => localStorage.removeItem(k));

    const saved = localStorage.getItem('site_content_v15');
    return saved ? JSON.parse(saved) : {
      home: {
        heroTitle: 'Shiva Shakti Temple',
        heroSubtitle: 'Discover inner peace and cosmic energy. Embark on a journey of spiritual awakening.',
        aboutTitle: 'The Cosmic Sanctum',
        aboutDesc: 'Welcome to the Shiva Shakti Temple, a sacred space dedicated to the eternal cosmic dance of Shiva and the divine energy of Shakti.',
      },
      about: {
        title: 'About the Temple',
        history: 'Founded centuries ago, this temple has served as a beacon of light for countless spiritual seekers...',
        vision: 'Our vision is to cultivate an environment where anyone can discover peace and connect with the Divine.',
      },
      darshan: {
        morningDarshan: '05:00 AM - 12:00 PM',
        eveningDarshan: '04:00 PM - 09:00 PM',
        morningAarti: '07:00 AM',
        eveningAarti: '07:00 PM',
        liveStreamUrl: 'https://youtu.be/WOqCMnF4haw?si=UL-Y7NxoqFthzr3X', // Placeholder
        tour360Url: 'https://youtu.be/8H2nVac2XIM?si=8YQMeXwOpPXuL1-i', // 360 VR Video
        cameras: [
          { id: 1, name: 'Main Sanctum (Garbhagriha)', location: 'Front View', url: 'https://youtu.be/WOqCMnF4haw?si=UL-Y7NxoqFthzr3X' },
          { id: 2, name: 'Nandi Pavilion', location: 'Side View', url: 'https://youtu.be/WOqCMnF4haw?si=UL-Y7NxoqFthzr3X' },
          { id: 3, name: 'Temple Outer View', location: 'Gopuram View', url: 'https://youtu.be/WOqCMnF4haw?si=UL-Y7NxoqFthzr3X' },
          { id: 4, name: 'Dhwajasthambam', location: 'Entrance', url: 'https://youtu.be/WOqCMnF4haw?si=UL-Y7NxoqFthzr3X' }
        ]
      },
      contact: {
        email: 'info@shivashaktimandir.org',
        phone: '+91 98765 43210',
        address: '108 Cosmic Path, Spiritual City',
      },
      store: {
        products: [
          { id: 4, name: 'Natural 5 Mukhi Rudraksha', stock: 50, price: '₹299', category: 'Spiritual Wear', rating: 4.9 },
          { id: 5, name: 'Brass Shiva Lingam Idol', stock: 15, price: '₹1250', category: 'Home Decor', rating: 5.0 },
          { id: 6, name: 'Premium Vibhuti (Sacred Ash)', stock: 200, price: '₹99', category: 'Puja Essentials', rating: 4.6 },
          { id: 7, name: 'Spatika Mala (Quartz)', stock: 25, price: '₹1599', category: 'Spiritual Wear', rating: 4.8 },
          { id: 8, name: 'Shiva Tandava Stotram Book', stock: 40, price: '₹199', category: 'Literature', rating: 4.7 },
          { id: 9, name: 'Copper Panchapatra Set', stock: 20, price: '₹550', category: 'Puja Essentials', rating: 4.5 }
        ]
      },
      donations: {
        totalReceived: '₹12,45,000',
        options: [
          { id: 1, label: 'Annadanam', description: 'Feed the needy' },
          { id: 2, label: 'Goshala', description: 'Care for cows' },
          { id: 3, label: 'Temple Construction', description: 'Building the sanctum' }
        ]
      },
      playlist: [
        { id: 1, title: 'Om Namah Shivaya', artist: 'Divine Chants', duration: '10:05', audioUrl: '' },
        { id: 2, title: 'Shiva Tandava Stotram', artist: 'Uma Mohan', duration: '08:45', audioUrl: '' },
        { id: 3, title: 'Mahamrityunjaya Mantra', artist: 'Suresh Wadkar', duration: '15:20', audioUrl: '' }
      ],
      festivals: [
        { id: 1, name: 'Maha Shivaratri', date: 'March 8, 2026', description: 'The Great Night of Shiva' },
        { id: 2, name: 'Shravan Somvar', date: 'July - August', description: 'Auspicious Mondays of Shravan' },
        { id: 3, name: 'Pradosham', date: 'Bi-monthly', description: 'Twilight worship of Lord Shiva' }
      ],
      sevas: [
        { id: 1, name: 'Rudrabhishekam', price: '₹1,116', description: 'Sacred bath for the Shiva Linga' },
        { id: 2, name: 'Bilva Archana', price: '₹501', description: 'Offering of sacred Bilva leaves' },
        { id: 3, name: 'Deepa Seva', price: '₹251', description: 'Lighting oil lamps in the temple' }
      ],
      aiGuide: {
        intro: "Seek spiritual remedies for life's challenges through divine wisdom",
        systemPrompt: "You are a spiritual guide from the Shiva Shakti Temple. Answer questions with wisdom, compassion, and reference to Vedic principles.",
        welcomeMessage: "Om Namah Shivaya! I am your spiritual guide. How can I assist you today?",
        problems: [
          { id: 'stress', label: 'Stress & Anxiety', icon: '😟', remedy: 'Maha Mrityunjaya Mantra (108 times daily), Monday Fasting, and Rudraksha (5 Mukhi).' },
          { id: 'job', label: 'Job & Career', icon: '💼', remedy: 'Offer Bilva leaves to Shiva Lingam on Mondays, Chant Shiva Tandava Stotram.' },
          { id: 'health', label: 'Health Issues', icon: '🏥', remedy: 'Perform Maha Rudrabhishekam, Chant Mrityunjaya Jaap, and wear a 3 Mukhi Rudraksha.' },
          { id: 'fear', label: 'Fear of Unknown', icon: '😨', remedy: 'Chant "Om Namah Shivaya" continuously, visit Shiva temple during Pradosham.' },
          { id: 'evil-eye', label: 'Negative Energy', icon: '🧿', remedy: 'Apply Bhasma (Vibhuti) on forehead, perform Deepa Seva in the evening.' }
        ]
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('site_content_v15', JSON.stringify(siteContent));
  }, [siteContent]);

  const updateSection = (sectionKey, updatedValues) => {
    setSiteContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        ...updatedValues
      }
    }));
  };

  const addItem = (sectionKey, listKey, item) => {
    setSiteContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: [...(prev[sectionKey][listKey] || []), { ...item, id: Date.now() }]
      }
    }));
  };

  const removeItem = (sectionKey, listKey, id) => {
    setSiteContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: prev[sectionKey][listKey].filter(item => item.id !== id)
      }
    }));
  };

  const updateItem = (sectionKey, listKey, id, updatedItem) => {
    setSiteContent(prev => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [listKey]: prev[sectionKey][listKey].map(item => item.id === id ? { ...item, ...updatedItem } : item)
      }
    }));
  };

  const applySection = (sectionKey, data) => {
    setSiteContent(prev => ({
      ...prev,
      [sectionKey]: data
    }));
  };

  return (
    <SiteContext.Provider value={{ siteContent, updateSection, addItem, removeItem, updateItem, applySection }}>
      {children}
    </SiteContext.Provider>
  );
};
