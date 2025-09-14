import React, { useState } from 'react';
import { MenuDisplay } from './student/MenuDisplay';
import { Cart } from './student/Cart';
import { OrderForm } from './student/OrderForm';
import { Receipt } from './student/Receipt';
import { EnhancedQueuePage } from './student/EnhancedQueuePage';
import { ProfilePage } from './student/ProfilePage';
import { useApp } from '../contexts/AppContext';
import { ShoppingCart, User, Clock, UserCircle } from 'lucide-react';

export const StudentInterface: React.FC = () => {
  const { state } = useApp();
  const [currentStep, setCurrentStep] = useState<'menu' | 'cart' | 'order' | 'receipt' | 'queue' | 'profile'>('menu');

  const getStepTitle = () => {
    switch (currentStep) {
      case 'menu': return 'Our Menu';
      case 'cart': return 'Your Cart';
      case 'order': return 'Order Details';
      case 'receipt': return 'Order Confirmation';
      case 'queue': return 'Queue Status';
      case 'profile': return 'My Profile';
      default: return 'Canteen App';
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'menu':
        return <MenuDisplay onViewCart={() => setCurrentStep('cart')} />;
      case 'cart':
        return (
          <Cart 
            onBackToMenu={() => setCurrentStep('menu')}
            onProceedToOrder={() => setCurrentStep('order')}
          />
        );
      case 'order':
        return (
          <OrderForm 
            onBack={() => setCurrentStep('cart')}
            onOrderComplete={() => setCurrentStep('receipt')}
          />
        );
      case 'receipt':
        return (
          <Receipt 
            onTrackOrder={() => setCurrentStep('queue')}
            onNewOrder={() => {
              setCurrentStep('menu');
            }}
          />
        );
      case 'queue':
        return (
          <EnhancedQueuePage 
            onNewOrder={() => setCurrentStep('menu')}
            onBackToMenu={() => setCurrentStep('menu')}
          />
        );
      case 'profile':
        return (
          <ProfilePage 
            onBackToMenu={() => setCurrentStep('menu')}
          />
        );
      default:
        return <MenuDisplay onViewCart={() => setCurrentStep('cart')} />;
    }
  };

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">College Canteen</h1>
              <p className="text-sm text-gray-600">{getStepTitle()}</p>
            </div>
            <div className="flex items-center space-x-4">
              {currentStep !== 'cart' && (
                <button
                  onClick={() => setCurrentStep('cart')}
                  className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <ShoppingCart size={24} />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              )}
              <button
                onClick={() => setCurrentStep('profile')}
                className={`p-2 transition-colors ${
                  currentStep === 'profile' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <UserCircle size={24} />
              </button>
              {state.currentOrder && (
                <button
                  onClick={() => setCurrentStep('queue')}
                  className="flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  <Clock size={16} />
                  <span className="text-sm font-medium">Token #{state.currentOrder.tokenNumber}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {renderCurrentStep()}
      </div>
    </div>
  );
};