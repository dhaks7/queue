import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, Order, Student, MenuItem } from '../types';
import { menuItems } from '../data/menuData';

interface AppState {
  cart: CartItem[];
  orders: Order[];
  currentUser: Student | null;
  currentView: 'student' | 'staff';
  currentOrder: Order | null;
  tokenCounter: number;
  servingToken: number;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_USER'; payload: Student }
  | { type: 'SET_VIEW'; payload: 'student' | 'staff' }
  | { type: 'CREATE_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: Order['status'] } }
  | { type: 'SET_CURRENT_ORDER'; payload: Order | null }
  | { type: 'UPDATE_SERVING_TOKEN'; payload: number }
  | { type: 'LOAD_PERSISTED_DATA'; payload: Partial<AppState> };

const initialState: AppState = {
  cart: [],
  orders: [],
  currentUser: null,
  currentView: 'student',
  currentOrder: null,
  tokenCounter: 1001,
  servingToken: 1000
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, action.payload]
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      };
    case 'SET_USER':
      return {
        ...state,
        currentUser: action.payload
      };
    case 'SET_VIEW':
      return {
        ...state,
        currentView: action.payload
      };
    case 'CREATE_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        tokenCounter: state.tokenCounter + 1,
        currentOrder: action.payload
      };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        ),
        currentOrder: state.currentOrder?.id === action.payload.orderId
          ? { ...state.currentOrder, status: action.payload.status }
          : state.currentOrder
      };
    case 'SET_CURRENT_ORDER':
      return {
        ...state,
        currentOrder: action.payload
      };
    case 'UPDATE_SERVING_TOKEN':
      return {
        ...state,
        servingToken: action.payload
      };
    case 'LOAD_PERSISTED_DATA':
      return {
        ...state,
        ...action.payload
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addToCart: (item: MenuItem, quantity?: number, customization?: string) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setUser: (user: Student) => void;
  setView: (view: 'student' | 'staff') => void;
  createOrder: (student: Student, paymentMethod: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getQueuePosition: (tokenNumber: number) => number;
  getEstimatedWaitTime: (tokenNumber: number) => number;
  isItemAvailable: (item: MenuItem) => boolean;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Persistence
  useEffect(() => {
    const savedData = localStorage.getItem('canteen-app-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_PERSISTED_DATA', payload: parsedData });
      } catch (error) {
        console.error('Error loading persisted data:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('canteen-app-data', JSON.stringify({
      orders: state.orders,
      tokenCounter: state.tokenCounter,
      servingToken: state.servingToken
    }));
  }, [state.orders, state.tokenCounter, state.servingToken]);

  // Helper functions
  const addToCart = (item: MenuItem, quantity = 1, customization?: string) => {
    const cartItem: CartItem = {
      ...item,
      quantity,
      customization
    };
    dispatch({ type: 'ADD_TO_CART', payload: cartItem });
  };

  const removeFromCart = (id: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setUser = (user: Student) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const setView = (view: 'student' | 'staff') => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  const createOrder = (student: Student, paymentMethod: string): Order => {
    const orderId = `ORD-${Date.now()}`;
    const tokenNumber = state.tokenCounter;
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + tax;
    
    const order: Order = {
      id: orderId,
      tokenNumber,
      student,
      items: [...state.cart],
      total,
      status: 'confirmed',
      paymentStatus: 'completed',
      createdAt: new Date(),
      estimatedTime: Math.max(...state.cart.map(item => item.prepTime)) + 5,
      receipt: {
        orderId,
        tokenNumber,
        studentName: student.name,
        department: student.department,
        items: [...state.cart],
        subtotal,
        tax,
        total,
        paymentMethod,
        timestamp: new Date()
      }
    };

    dispatch({ type: 'CREATE_ORDER', payload: order });
    dispatch({ type: 'CLEAR_CART' });
    return order;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } });
  };

  const getQueuePosition = (tokenNumber: number): number => {
    const activeOrders = state.orders.filter(order => 
      order.status !== 'served' && order.tokenNumber <= tokenNumber
    );
    return activeOrders.length;
  };

  const getEstimatedWaitTime = (tokenNumber: number): number => {
    const position = getQueuePosition(tokenNumber);
    return Math.max(0, (position - 1) * 5); // 5 minutes average per order
  };

  const isItemAvailable = (item: MenuItem): boolean => {
    if (!item.inStock) return false;
    
    const now = new Date();
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                       now.getMinutes().toString().padStart(2, '0');
    
    return currentTime >= item.availability.startTime && currentTime <= item.availability.endTime;
  };

  const contextValue = {
    state,
    dispatch,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    setUser,
    setView,
    createOrder,
    updateOrderStatus,
    getQueuePosition,
    getEstimatedWaitTime,
    isItemAvailable
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};