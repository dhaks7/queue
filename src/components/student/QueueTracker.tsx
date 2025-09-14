import React, { useEffect, useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Clock, Users, CheckCircle2, Utensils, ShoppingCart } from 'lucide-react';

interface QueueTrackerProps {
  onNewOrder: () => void;
}

export const QueueTracker: React.FC<QueueTrackerProps> = ({ onNewOrder }) => {
  const { state, getQueuePosition, getEstimatedWaitTime } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!state.currentOrder) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <p className="text-gray-600 mb-4">No active order found</p>
        <button
          onClick={onNewOrder}
          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Place New Order
        </button>
      </div>
    );
  }

  const { currentOrder } = state;
  const position = getQueuePosition(currentOrder.tokenNumber);
  const estimatedWait = getEstimatedWaitTime(currentOrder.tokenNumber);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      case 'preparing': return 'text-yellow-600 bg-yellow-100';
      case 'ready': return 'text-green-600 bg-green-100';
      case 'served': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <Clock size={20} />;
      case 'preparing': return <Utensils size={20} />;
      case 'ready': return <CheckCircle2 size={20} />;
      case 'served': return <CheckCircle2 size={20} />;
      default: return <Clock size={20} />;
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Your order has been confirmed and is in the queue.';
      case 'preparing': return 'Great! Your order is being prepared by our chef.';
      case 'ready': return 'Your order is ready! Please collect it from the counter.';
      case 'served': return 'Order completed. Thank you!';
      default: return 'Processing your order...';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Current Status */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center mb-6">
          <div className={`inline-flex items-center px-4 py-2 rounded-full font-medium ${getStatusColor(currentOrder.status)}`}>
            {getStatusIcon(currentOrder.status)}
            <span className="ml-2 capitalize">{currentOrder.status}</span>
          </div>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Token #{currentOrder.tokenNumber}</h2>
          <p className="text-gray-600">{getStatusMessage(currentOrder.status)}</p>
        </div>

        {/* Queue Information */}
        {currentOrder.status !== 'served' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Users className="mx-auto text-blue-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-blue-600">{Math.max(0, position - 1)}</p>
              <p className="text-sm text-gray-600">Orders ahead</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Clock className="mx-auto text-green-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-green-600">{estimatedWait}</p>
              <p className="text-sm text-gray-600">Minutes wait</p>
            </div>
            
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <Utensils className="mx-auto text-yellow-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-yellow-600">{state.servingToken}</p>
              <p className="text-sm text-gray-600">Now serving</p>
            </div>
          </div>
        )}

        {/* Progress Steps */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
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
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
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
          <div className="flex mt-4">
            <div className={`h-1 flex-1 rounded-l ${
              ['preparing', 'ready', 'served'].includes(currentOrder.status) ? 'bg-green-500' : 'bg-gray-200'
            }`}></div>
            <div className={`h-1 flex-1 ${
              ['ready', 'served'].includes(currentOrder.status) ? 'bg-green-500' : 'bg-gray-200'
            }`}></div>
            <div className={`h-1 flex-1 rounded-r ${
              currentOrder.status === 'served' ? 'bg-green-500' : 'bg-gray-200'
            }`}></div>
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Order ID:</span>
            <span className="font-medium">{currentOrder.id}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Ordered At:</span>
            <span className="font-medium">{currentOrder.createdAt.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Student:</span>
            <span className="font-medium">{currentOrder.student.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Department:</span>
            <span className="font-medium">{currentOrder.student.department}</span>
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
          <span>Total:</span>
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
          Place New Order
        </button>
      </div>
    </div>
  );
};