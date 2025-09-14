import React, { useEffect, useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Clock, Users, CheckCircle2, Utensils, ShoppingCart, AlertCircle, TrendingUp, Timer } from 'lucide-react';

interface EnhancedQueuePageProps {
  onNewOrder: () => void;
  onBackToMenu: () => void;
}

export const EnhancedQueuePage: React.FC<EnhancedQueuePageProps> = ({ onNewOrder, onBackToMenu }) => {
  const { state, getQueuePosition, getEstimatedWaitTime } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (state.currentOrder) {
        const elapsed = Math.floor((new Date().getTime() - state.currentOrder.createdAt.getTime()) / 1000 / 60);
        setTimeElapsed(elapsed);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [state.currentOrder]);

  if (!state.currentOrder) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBackToMenu}
            className="text-blue-600 hover:text-blue-800 transition-colors font-medium"
          >
            ← Back to Menu
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Queue Status</h2>
          <div></div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <AlertCircle size={64} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Order</h3>
          <p className="text-gray-600 mb-6">You don't have any active orders in the queue</p>
          <button
            onClick={onNewOrder}
            className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
          >
            <ShoppingCart size={20} className="mr-2" />
            Place New Order
          </button>
        </div>
      </div>
    );
  }

  const { currentOrder } = state;
  const position = getQueuePosition(currentOrder.tokenNumber);
  const estimatedWait = getEstimatedWaitTime(currentOrder.tokenNumber);
  const ordersAhead = Math.max(0, position - 1);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'preparing': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'ready': return 'text-green-600 bg-green-100 border-green-200';
      case 'served': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <Clock size={24} />;
      case 'preparing': return <Utensils size={24} />;
      case 'ready': return <CheckCircle2 size={24} />;
      case 'served': return <CheckCircle2 size={24} />;
      default: return <Clock size={24} />;
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Your order has been confirmed and is waiting in the queue.';
      case 'preparing': return 'Great news! Your order is being prepared by our chef.';
      case 'ready': return 'Your order is ready! Please collect it from the counter.';
      case 'served': return 'Order completed. Thank you for choosing our canteen!';
      default: return 'Processing your order...';
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'confirmed': return 25;
      case 'preparing': return 50;
      case 'ready': return 75;
      case 'served': return 100;
      default: return 0;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToMenu}
          className="text-blue-600 hover:text-blue-800 transition-colors font-medium"
        >
          ← Back to Menu
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Queue Status</h2>
        <div className="text-right text-sm text-gray-600">
          <p>Last Updated</p>
          <p className="font-medium">{currentTime.toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Token Display */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white text-center">
        <div className="mb-4">
          <h1 className="text-5xl font-bold mb-2">#{currentOrder.tokenNumber}</h1>
          <p className="text-blue-200 text-lg">Your Token Number</p>
        </div>
        
        <div className={`inline-flex items-center px-6 py-3 rounded-full font-medium border-2 ${getStatusColor(currentOrder.status)} bg-white`}>
          {getStatusIcon(currentOrder.status)}
          <span className="ml-2 capitalize text-lg">{currentOrder.status}</span>
        </div>
        
        <p className="mt-4 text-blue-100">{getStatusMessage(currentOrder.status)}</p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="mb-4">
          <div className="flex justify-between text-sm font-medium text-gray-600 mb-2">
            <span>Order Progress</span>
            <span>{getProgressPercentage(currentOrder.status)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${getProgressPercentage(currentOrder.status)}%` }}
            ></div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mt-6">
          {[
            { step: 'confirmed', label: 'Confirmed', icon: Clock },
            { step: 'preparing', label: 'Preparing', icon: Utensils },
            { step: 'ready', label: 'Ready', icon: CheckCircle2 },
            { step: 'served', label: 'Served', icon: CheckCircle2 }
          ].map((step, index) => {
            const isActive = currentOrder.status === step.step;
            const isCompleted = ['confirmed', 'preparing', 'ready', 'served'].indexOf(currentOrder.status) >= index;
            const Icon = step.icon;

            return (
              <div key={step.step} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                  isCompleted ? 'bg-green-500 text-white shadow-lg' : 'bg-gray-200 text-gray-400'
                } ${isActive ? 'ring-4 ring-blue-200' : ''}`}>
                  <Icon size={20} />
                </div>
                <span className={`text-sm font-medium ${
                  isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Queue Information */}
      {currentOrder.status !== 'served' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-3">
              <Users className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-blue-600 mb-1">{ordersAhead}</p>
            <p className="text-sm text-gray-600">Orders Ahead</p>
            <p className="text-xs text-gray-500 mt-1">Your position in queue</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-3">
              <Clock className="text-green-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-green-600 mb-1">{estimatedWait}</p>
            <p className="text-sm text-gray-600">Minutes Wait</p>
            <p className="text-xs text-gray-500 mt-1">Estimated time</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="p-3 bg-orange-100 rounded-full w-fit mx-auto mb-3">
              <Utensils className="text-orange-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-orange-600 mb-1">#{state.servingToken}</p>
            <p className="text-sm text-gray-600">Now Serving</p>
            <p className="text-xs text-gray-500 mt-1">Current token</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-3">
              <Timer className="text-purple-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-purple-600 mb-1">{timeElapsed}</p>
            <p className="text-sm text-gray-600">Minutes Elapsed</p>
            <p className="text-xs text-gray-500 mt-1">Since order placed</p>
          </div>
        </div>
      )}

      {/* Live Queue Status */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp size={20} className="mr-2 text-blue-600" />
          Live Queue Status
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span className="text-sm font-medium text-green-800">Currently Serving</span>
            <span className="text-lg font-bold text-green-600">Token #{state.servingToken}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-blue-800">Your Token</span>
            <span className="text-lg font-bold text-blue-600">Token #{currentOrder.tokenNumber}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
            <span className="text-sm font-medium text-yellow-800">Your Position</span>
            <span className="text-lg font-bold text-yellow-600">
              {ordersAhead === 0 ? 'Next in line!' : `${ordersAhead} orders ahead`}
            </span>
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-medium">{currentOrder.id.slice(-8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Ordered At:</span>
              <span className="font-medium">{currentOrder.createdAt.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Payment Status:</span>
              <span className="font-medium text-green-600">Completed</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Student:</span>
              <span className="font-medium">{currentOrder.student.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Department:</span>
              <span className="font-medium">{currentOrder.student.department}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Items:</span>
              <span className="font-medium">{currentOrder.items.length} items</span>
            </div>
          </div>
        </div>

        <hr className="my-4" />

        <div className="space-y-2">
          {currentOrder.items.map((item, index) => (
            <div key={index} className="flex justify-between items-start">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                {item.customization && (
                  <p className="text-sm text-blue-600">Note: {item.customization}</p>
                )}
              </div>
              <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total Amount:</span>
          <span className="text-green-600">₹{currentOrder.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <button
          onClick={onNewOrder}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
        >
          <ShoppingCart size={20} className="mr-2" />
          Place Another Order
        </button>
      </div>
    </div>
  );
};