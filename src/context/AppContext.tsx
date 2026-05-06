import React, { createContext, useContext, useState, useEffect } from 'react';
import { IPhone } from '../types';

interface CartItem extends IPhone {
  quantity: number;
}

interface User {
  email: string;
  name: string;
}

interface RegisterUser extends User {
  password: string;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: IPhone) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  user: User | null;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (user: RegisterUser) => { success: boolean; message: string };
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<RegisterUser[]>(() => {
    const saved = localStorage.getItem('registeredUsers');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const addToCart = (product: IPhone) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const login = (email: string, password: string) => {
    const foundUser = registeredUsers.find(u => u.email === email);
    if (!foundUser) {
      return { success: false, message: 'Email không tồn tại.' };
    }
    if (foundUser.password !== password) {
      return { success: false, message: 'Mật khẩu không chính xác.' };
    }
    setUser({ email: foundUser.email, name: foundUser.name });
    return { success: true, message: 'Đăng nhập thành công.' };
  };

  const register = (newUser: RegisterUser) => {
    const exists = registeredUsers.some(u => u.email === newUser.email);
    if (exists) {
      return { success: false, message: 'Email này đã được đăng ký.' };
    }
    setRegisteredUsers(prev => [...prev, newUser]);
    return { success: true, message: 'Đăng ký thành công! Vui lòng đăng nhập.' };
  };

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      user, login, register, logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
