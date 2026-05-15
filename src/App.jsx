import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SiteProvider } from './context/SiteContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Seva from './pages/Seva';
import Donation from './pages/Donation';
import Timings from './pages/Timings';
import LiveDarshan from './pages/LiveDarshan';
import Store from './pages/Store';
import Festivals from './pages/Festivals';
import Meditation from './pages/Meditation';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Account from './pages/Account';
import VirtualTour from './pages/VirtualTour';
import Community from './pages/Community';
import InfoPage from './pages/InfoPage';
import Login from './pages/Login';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <CartProvider>
          <Router>
        <div className="app-container">
          <Navbar />
          <main>
            <Routes>
              {/* Public routes */}
              <Route path="/"             element={<Home />} />
              <Route path="/about"        element={<About />} />
              <Route path="/seva"         element={<Seva />} />
              <Route path="/donation"     element={<Donation />} />
              <Route path="/timings"      element={<Timings />} />
              <Route path="/live-darshan" element={<LiveDarshan />} />
              <Route path="/store"        element={<Store />} />
              <Route path="/festivals"    element={<Festivals />} />
              <Route path="/meditation"   element={<Meditation />} />
              <Route path="/cart"         element={<Cart />} />
              <Route path="/virtual-tour" element={<VirtualTour />} />
              <Route path="/community"    element={<Community />} />
              <Route path="/privacy"      element={<InfoPage title="Privacy Policy" />} />
              <Route path="/terms"        element={<InfoPage title="Terms of Service" />} />
              <Route path="/80g"          element={<InfoPage title="80G Certification" />} />
              <Route path="/login"        element={<Login />} />

              {/* Protected: devotee dashboard */}
              <Route
                path="/account"
                element={
                  <ProtectedRoute requiredRole="user">
                    <Account />
                  </ProtectedRoute>
                }
              />

              {/* Protected: admin dashboard */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
          </Router>
        </CartProvider>
      </SiteProvider>
    </AuthProvider>
  );
}

export default App;
