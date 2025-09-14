import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { Order } from '../types';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp,
  Calendar,
  RefreshCw,
  Utensils
} from 'lucide-react';

export const StaffDashboard: React.FC = () => {
  const { state, updateOrderStatus, dispatch } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<'all' | Order['status']>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Auto refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshing(true);
      setTimeout(() => setRefreshing(false), 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredOrders = selectedStatus === 'all' 
    ? state.orders 
    : state.orders.filter(order => order.status === selectedStatus);

  const activeOrders = state.orders.filter(order => order.status !== 'served');
  const todayOrders = state.orders.filter(order => {
    const today = new Date();
    const orderDate = order.createdAt;
    return orderDate.toDateString() === today.toDateString();
  });

  const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'served': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    updateOrderStatus(orderId, newStatus);
    
    // Auto-advance serving token when order is served
    if (newStatus === 'served') {
      const order = state.orders.find(o => o.id === orderId);
      if (order && order.tokenNumber === state.servingToken + 1) {
        dispatch({ type: 'UPDATE_SERVING_TOKEN', payload: order.tokenNumber });
      }
    }
  };

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    switch (currentStatus) {
      case 'confirmed': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'served';
      default: return null;
    }
  };

  const stats = [
    {
      title: 'Active Orders',
      value: activeOrders.length,
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: "Today's Orders",
      value: todayOrders.length,
      icon: Calendar,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Revenue Today',
      value: `₹${totalRevenue.toFixed(0)}`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: 'Now Serving',
      value: `#${state.servingToken}`,
      icon: Utensils,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
              <p className="text-gray-600">Manage orders and track queue status</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`p-2 rounded-full transition-all ${refreshing ? 'animate-spin bg-blue-100' : 'bg-gray-100'}`}>
                <RefreshCw size={20} className="text-gray-600" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="font-medium">{new Date().toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bg}`}>
                    <Icon size={24} className={stat.color} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Serving */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Currently Serving</h2>
              <p className="text-blue-200">Next in queue: #{state.servingToken + 1}</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold">#{state.servingToken}</p>
              <p className="text-blue-200">Token Number</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Orders', count: state.orders.length },
              { key: 'confirmed', label: 'Confirmed', count: state.orders.filter(o => o.status === 'confirmed').length },
              { key: 'preparing', label: 'Preparing', count: state.orders.filter(o => o.status === 'preparing').length },
              { key: 'ready', label: 'Ready', count: state.orders.filter(o => o.status === 'ready').length },
              { key: 'served', label: 'Served', count: state.orders.filter(o => o.status === 'served').length }
            ].map(filter => (
              <button
                key={filter.key}
                onClick={() => setSelectedStatus(filter.key as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedStatus === filter.key
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Orders ({filteredOrders.length})
            </h3>
          </div>
          
          {filteredOrders.length === 0 ? (
            <div className="p-8 text-center">
              <Users size={48} className="mx-auto text-gray-400 mb-4" />
              <h4 className="text-lg font-medium text-gray-600 mb-2">No orders found</h4>
              <p className="text-gray-500">Orders will appear here once customers place them.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredOrders.map(order => (
                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="text-2xl font-bold text-blue-600">
                          #{order.tokenNumber}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{order.student.name}</h4>
                          <p className="text-sm text-gray-600">{order.student.department}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <h5 className="font-medium text-gray-900 mb-2">Items:</h5>
                        <div className="space-y-1">
                          {order.items.map((item, index) => (
                            <div key={index} className="text-sm text-gray-600 flex justify-between">
                              <span>{item.name} x{item.quantity}</span>
                              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Ordered: {order.createdAt.toLocaleString()}</span>
                        <span className="font-bold text-green-600">Total: ₹{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="ml-6 flex flex-col space-y-2">
                      {getNextStatus(order.status) && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status)!)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          Mark as {getNextStatus(order.status)?.charAt(0).toUpperCase() + getNextStatus(order.status)?.slice(1)}
                        </button>
                      )}
                      {order.status === 'served' && (
                        <div className="flex items-center text-green-600 text-sm">
                          <CheckCircle2 size={16} className="mr-1" />
                          Completed
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};