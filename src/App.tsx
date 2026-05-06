/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import MainLayout from './components/layout/MainLayout';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Management from './pages/Management';
import News from './pages/News';
import Promo from './pages/Promo';
import Checkout from './pages/Checkout';
import NewsDetail from './pages/NewsDetail';
import { ConfigProvider, theme as antTheme, App as AntdApp } from 'antd';
import { AppProvider, useAppContext } from './context/AppContext';

// Enhanced page transition component
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 1.01 }}
      transition={{ 
        duration: 0.4, 
        ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier for a more professional feel
      }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

function AppRoutes() {
  const location = useLocation();
  
  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<PageTransition><ProductList /></PageTransition>} />
          <Route path="/news" element={<PageTransition><News /></PageTransition>} />
          <Route path="/news/:id" element={<PageTransition><NewsDetail /></PageTransition>} />
          <Route path="/promo" element={<PageTransition><Promo /></PageTransition>} />
          <Route path="/management" element={<PageTransition><Management /></PageTransition>} />
          <Route path="/product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
          <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
          <Route path="/:category" element={<PageTransition><ProductList /></PageTransition>} />
          <Route path="*" element={<PageTransition><div className="text-center py-20">404 - Không tìm thấy trang</div></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </MainLayout>
  );
}

function AppContent() {
  return (
    <ConfigProvider
      theme={{
        algorithm: antTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#000000',
          borderRadius: 12,
          fontFamily: 'Inter, sans-serif',
        },
      }}
    >
      <AntdApp>
        <Router>
          <AppRoutes />
        </Router>
      </AntdApp>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

