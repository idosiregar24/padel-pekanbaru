import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import BookingFlow from './components/BookingFlow';
import Preloader from './components/Preloader';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import HistoryPage from './pages/HistoryPage';
import AdminPage from './pages/AdminPage';
import CoachesPage from './pages/CoachesPage';
import AuthPage from './pages/AuthPage';

function AnimatedRoutes({ isAdmin, onBookClick, user }) {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
        <Route path="/coaches" element={<PageWrapper><CoachesPage /></PageWrapper>} />
        <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper>} />

        {/* Protected Routes */}
        <Route 
          path="/history" 
          element={user ? <PageWrapper><HistoryPage /></PageWrapper> : <Navigate to="/auth" replace />} 
        />
        
        <Route 
          path="/admin" 
          element={isAdmin ? <PageWrapper><AdminPage /></PageWrapper> : <Navigate to="/" replace />} 
        />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const { user } = useAuth();
  const [isBookingOpen, setBookingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Kunci Keamanan Berlapis
  const ADMIN_EMAIL = 'ido24si@mahasiswa.pcr.ac.id';
  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="bg-primary-light min-h-screen text-primary-dark font-body selection:bg-primary-cyan selection:text-white flex flex-col">
        <AnimatePresence>
          {isLoading && <Preloader />}
        </AnimatePresence>

        <Navbar 
          onBookClick={() => setBookingOpen(true)} 
          isAdmin={isAdmin}
        />
        
        <main className="flex-1 pt-24">
          <AnimatedRoutes isAdmin={isAdmin} user={user} onBookClick={() => setBookingOpen(true)} />
        </main>

        <Contact />
        
        {/* Global Modals */}
        <BookingFlow 
          isOpen={isBookingOpen} 
          onClose={() => setBookingOpen(false)} 
          onAuthRequired={() => window.location.href = '/auth'}
        />
      </div>
    </Router>
  );
}

export default App;
