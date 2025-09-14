import React, { useState } from 'react';
import { menuItems } from '../../data/menuData';
import { MenuItem } from '../../types';
import { useApp } from '../../contexts/AppContext';
import { Plus, Clock, AlertCircle, CheckCircle } from 'lucide-react';

interface MenuDisplayProps {
  onViewCart: () => void;
}

export const MenuDisplay: React.FC<MenuDisplayProps> = ({ onViewCart }) => {
  const { addToCart, isItemAvailable } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [customization, setCustomization] = useState('');

  const categories = ['all', 'South Indian', 'North Indian', 'Snacks', 'Juices', 'Ice Creams', 'Desserts'];
  
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: MenuItem, quantity = 1) => {
    addToCart(item, quantity, customization);
    setSelectedItem(null);
    setCustomization('');
    
    // Show success feedback
    const button = document.getElementById(`add-${item.id}`);
    if (button) {
      button.innerHTML = '<span class="text-green-600 font-medium">Added!</span>';
      setTimeout(() => {
        button.innerHTML = '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>';
      }, 1000);
    }
  };

  const getStatusBadge = (item: MenuItem) => {
    if (!item.inStock) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <AlertCircle size={12} className="mr-1" />
          Out of Stock
        </span>
      );
    }
    
    if (!isItemAvailable(item)) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          <Clock size={12} className="mr-1" />
          Not Available Now
        </span>
      );
    }

    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <CheckCircle size={12} className="mr-1" />
        Available
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Items' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-w-16 aspect-h-9">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <span className="text-lg font-bold text-green-600">₹{item.price}</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              
              <div className="flex justify-between items-center mb-3">
                {getStatusBadge(item)}
                <span className="text-sm text-gray-500">
                  {item.availability.startTime} - {item.availability.endTime}
                </span>
              </div>

              <button
                id={`add-${item.id}`}
                onClick={() => setSelectedItem(item)}
                disabled={!item.inStock || !isItemAvailable(item)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Item Customization Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">{selectedItem.name}</h3>
            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <p className="text-gray-600 mb-4">{selectedItem.description}</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Instructions (Optional)
              </label>
              <textarea
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={3}
                placeholder="e.g., Less spicy, Extra sauce..."
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddToCart(selectedItem)}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add to Cart - ₹{selectedItem.price}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};