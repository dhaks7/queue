import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { User, Building, Hash, Clock, ShoppingBag, Calendar, Edit3, Save, X } from 'lucide-react';

interface ProfilePageProps {
  onBackToMenu: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onBackToMenu }) => {
  const { state, setUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: state.currentUser?.name || '',
    department: state.currentUser?.department || '',
    rollNumber: state.currentUser?.rollNumber || ''
  });

  const departments = [
    'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Chemical',
    'Information Technology', 'Electrical', 'Biotechnology', 'Aerospace'
  ];

  const userOrders = state.orders.filter(order => 
    order.student.name === state.currentUser?.name &&
    order.student.department === state.currentUser?.department
  );

  const activeOrder = userOrders.find(order => order.status !== 'served');
  const completedOrders = userOrders.filter(order => order.status === 'served');
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);

  const handleSaveProfile = () => {
    if (editForm.name && editForm.department && editForm.rollNumber) {
      setUser({
        name: editForm.name,
        department: editForm.department,
        rollNumber: editForm.rollNumber
      });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: state.currentUser?.name || '',
      department: state.currentUser?.department || '',
      rollNumber: state.currentUser?.rollNumber || ''
    });
    setIsEditing(false);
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
        <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
        <div></div>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <User size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  {state.currentUser?.name || 'Guest User'}
                </h3>
                <p className="text-blue-200">
                  {state.currentUser?.department || 'No Department'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
            >
              <Edit3 size={20} />
            </button>
          </div>
        </div>

        <div className="p-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <select
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Roll Number
                </label>
                <input
                  type="text"
                  value={editForm.rollNumber}
                  onChange={(e) => setEditForm({ ...editForm, rollNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your roll number"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <Save size={16} className="mr-2" />
                  Save Changes
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center"
                >
                  <X size={16} className="mr-2" />
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="font-medium">{state.currentUser?.name || 'Not set'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Building size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium">{state.currentUser?.department || 'Not set'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Hash size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Roll Number</p>
                  <p className="font-medium">{state.currentUser?.rollNumber || 'Not set'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <ShoppingBag size={24} className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{userOrders.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalSpent.toFixed(0)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Clock size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Orders</p>
              <p className="text-2xl font-bold text-gray-900">{activeOrder ? 1 : 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Order */}
      {activeOrder && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Active Order</h3>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="text-2xl font-bold text-blue-600">#{activeOrder.tokenNumber}</div>
                <div>
                  <p className="font-medium">Order #{activeOrder.id.slice(-6)}</p>
                  <p className="text-sm text-gray-600">{activeOrder.createdAt.toLocaleString()}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                activeOrder.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                activeOrder.status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                activeOrder.status === 'ready' ? 'bg-green-100 text-green-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {activeOrder.status.charAt(0).toUpperCase() + activeOrder.status.slice(1)}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              <p>{activeOrder.items.length} items • ₹{activeOrder.total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Order History */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order History</h3>
        {completedOrders.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBag size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No completed orders yet</p>
            <p className="text-sm text-gray-500">Your order history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {completedOrders.slice(0, 5).map(order => (
              <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="text-lg font-bold text-gray-600">#{order.tokenNumber}</div>
                    <div>
                      <p className="font-medium">Order #{order.id.slice(-6)}</p>
                      <p className="text-sm text-gray-600">{order.createdAt.toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{order.total.toFixed(2)}</p>
                    <p className="text-sm text-gray-600">{order.items.length} items</p>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {order.items.map(item => item.name).join(', ')}
                </div>
              </div>
            ))}
            {completedOrders.length > 5 && (
              <p className="text-center text-sm text-gray-500">
                And {completedOrders.length - 5} more orders...
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};