import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MenuItem, OrderItem } from '../types';
import { menuItems } from '../data/menuData';

const { width } = Dimensions.get('window');

interface MenuScreenProps {
  onAddToCart: (item: OrderItem) => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const categories = ['All', 'South Indian', 'North Indian', 'Snacks', 'Juices', 'Ice Creams', 'Desserts'];
  
  const currentTime = new Date().toTimeString().slice(0, 5);

  const filteredItems = useMemo(() => {
    let items = menuItems.filter(item => {
      const isAvailable = currentTime >= item.availability.startTime && currentTime <= item.availability.endTime;
      return isAvailable && item.stock > 0;
    });

    if (selectedCategory !== 'All') {
      items = items.filter(item => item.category === selectedCategory);
    }

    return items;
  }, [selectedCategory, currentTime]);

  const handleQuantityChange = (itemId: string, change: number) => {
    setCart(prev => {
      const newQuantity = (prev[itemId] || 0) + change;
      if (newQuantity <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: Math.min(newQuantity, 5) };
    });
  };

  const handleAddToCart = (item: MenuItem) => {
    const quantity = cart[item.id] || 1;
    if (quantity === 0) {
      Alert.alert('Select Quantity', 'Please select quantity before adding to cart');
      return;
    }
    
    const orderItem: OrderItem = {
      menuItem: item,
      quantity,
      subtotal: item.price * quantity
    };
    onAddToCart(orderItem);
    setCart(prev => ({ ...prev, [item.id]: 0 }));
    
    Alert.alert('Added to Cart', `${item.name} x${quantity} added to cart!`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#3B82F6', '#8B5CF6']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Menu</Text>
        <Text style={styles.headerSubtitle}>Order your favorite food</Text>
      </LinearGradient>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive
              ]}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {filteredItems.map(item => (
          <View key={item.id} style={styles.menuItem}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            
            <View style={styles.itemContent}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
              </View>
              
              <Text style={styles.itemDescription} numberOfLines={2}>
                {item.description}
              </Text>
              
              <View style={styles.itemMeta}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaText}>⭐ {item.rating}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaText}>🕒 {item.prepTime} min</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaText}>📦 {item.stock} left</Text>
                </View>
              </View>

              <View style={styles.itemActions}>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    onPress={() => handleQuantityChange(item.id, -1)}
                    style={[styles.quantityButton, !cart[item.id] && styles.quantityButtonDisabled]}
                    disabled={!cart[item.id]}
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{cart[item.id] || 0}</Text>
                  <TouchableOpacity
                    onPress={() => handleQuantityChange(item.id, 1)}
                    style={[styles.quantityButton, (cart[item.id] || 0) >= 5 && styles.quantityButtonDisabled]}
                    disabled={(cart[item.id] || 0) >= 5}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
                
                <TouchableOpacity
                  onPress={() => handleAddToCart(item)}
                  style={[
                    styles.addButton,
                    !cart[item.id] && styles.addButtonDisabled
                  ]}
                  disabled={!cart[item.id]}
                >
                  <Text style={[
                    styles.addButtonText,
                    !cart[item.id] && styles.addButtonTextDisabled
                  ]}>
                    🛒 Add to Cart
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {filteredItems.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No items available</Text>
            <Text style={styles.emptyText}>
              {selectedCategory !== 'All'
                ? `No ${selectedCategory} items are available right now`
                : 'No items are available at this time'}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  categoryContainer: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  categoryScroll: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
  },
  categoryButtonActive: {
    backgroundColor: '#F97316',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: 'white',
  },
  menuContainer: {
    flex: 1,
    padding: 16,
  },
  menuItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  itemContent: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
  },
  itemDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  itemMeta: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metaItem: {
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonDisabled: {
    opacity: 0.5,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  addButtonTextDisabled: {
    color: '#9CA3AF',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default MenuScreen;