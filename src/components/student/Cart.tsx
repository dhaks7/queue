import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';

interface CartProps {
  onBackToMenu: () => void;
  onProceedToOrder: () => void;
}

export const Cart: React.FC<CartProps> = ({ onBackToMenu, onProceedToOrder }) => {
  const { state, updateCartQuantity, removeFromCart } = useApp();

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  if (state.cart.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
        <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
        <button
          onClick={onBackToMenu}
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBackToMenu}
        className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Menu
      </button>

      {/* Cart Items */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Cart Items</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {state.cart.map(item => (
            <div key={item.id} className="p-4 flex items-center space-x-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.category}</p>
                {item.customization && (
                  <p className="text-sm text-blue-600 mt-1">Note: {item.customization}</p>
                )}
                <p className="text-lg font-semibold text-green-600 mt-1">₹{item.price}</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-1 text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax (5%)</span>
            <span className="font-medium">₹{tax.toFixed(2)}</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span className="text-green-600">₹{total.toFixed(2)}</span>
          </div>
        </div>
        
        <button
          onClick={onProceedToOrder}
          className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Proceed to Order
        </button>
      </div>
    </div>
  );
};