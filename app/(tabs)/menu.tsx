import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  useColorScheme,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, Minus, ShoppingCart, Star } from 'lucide-react-native';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  availability: boolean;
  preparationTime: number;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice with tender chicken pieces and traditional spices',
    price: 120,
    image: 'https://images.pexels.com/photos/1191639/pexels-photo-1191639.jpeg',
    rating: 4.8,
    category: 'Main Course',
    availability: true,
    preparationTime: 15,
  },
  {
    id: '2',
    name: 'Masala Dosa',
    description: 'Crispy crepe with spiced potato filling, served with sambar and chutney',
    price: 80,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg',
    rating: 4.7,
    category: 'South Indian',
    availability: true,
    preparationTime: 10,
  },
  {
    id: '3',
    name: 'Paneer Butter Masala',
    description: 'Creamy tomato-based curry with soft cottage cheese cubes',
    price: 100,
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
    rating: 4.6,
    category: 'Main Course',
    availability: true,
    preparationTime: 12,
  },
  {
    id: '4',
    name: 'Chole Bhature',
    description: 'Spicy chickpea curry with fluffy deep-fried bread',
    price: 90,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    rating: 4.5,
    category: 'North Indian',
    availability: false,
    preparationTime: 8,
  },
  {
    id: '5',
    name: 'Veg Sandwich',
    description: 'Grilled sandwich with fresh vegetables and cheese',
    price: 60,
    image: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg',
    rating: 4.3,
    category: 'Snacks',
    availability: true,
    preparationTime: 5,
  },
  {
    id: '6',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt-based drink with fresh mango pulp',
    price: 40,
    image: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg',
    rating: 4.9,
    category: 'Beverages',
    availability: true,
    preparationTime: 3,
  },
];

const categories = ['All', 'Main Course', 'South Indian', 'North Indian', 'Snacks', 'Beverages'];

export default function MenuScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      return prev.reduce((acc, cartItem) => {
        if (cartItem.id === itemId) {
          if (cartItem.quantity > 1) {
            acc.push({ ...cartItem, quantity: cartItem.quantity - 1 });
          }
        } else {
          acc.push(cartItem);
        }
        return acc;
      }, [] as CartItem[]);
    });
  };

  const getCartQuantity = (itemId: string) => {
    const cartItem = cart.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before placing an order.');
      return;
    }

    const totalTime = Math.max(...cart.map(item => item.preparationTime));
    
    Alert.alert(
      'Order Placed Successfully!',
      `Total: ₹${getTotalPrice()}\nEstimated preparation time: ${totalTime} minutes\n\nYou will be notified when your order is ready.`,
      [
        {
          text: 'OK',
          onPress: () => setCart([])
        }
      ]
    );
  };

  const styles = createStyles(isDark);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={isDark ? ['#1A1A1A', '#2D2D2D'] : ['#2E5BFF', '#4F6EFF']}
        style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>
        <Text style={styles.headerSubtitle}>Order your favorite food</Text>
      </LinearGradient>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}>
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.categoryTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.menuItem}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            
            <View style={styles.itemContent}>
              <View style={styles.itemHeader}>
                <View style={styles.itemTitleContainer}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Text style={styles.rating}>{item.rating}</Text>
                  </View>
                </View>
                
                <Text style={styles.itemPrice}>₹{item.price}</Text>
              </View>
              
              <Text style={styles.itemDescription}>{item.description}</Text>
              
              <View style={styles.itemFooter}>
                <View style={styles.timeContainer}>
                  <Text style={styles.prepTime}>{item.preparationTime} min</Text>
                </View>
                
                {item.availability ? (
                  <View style={styles.quantityContainer}>
                    {getCartQuantity(item.id) > 0 ? (
                      <View style={styles.quantityControls}>
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => removeFromCart(item.id)}>
                          <Minus size={16} color="white" />
                        </TouchableOpacity>
                        
                        <Text style={styles.quantityText}>
                          {getCartQuantity(item.id)}
                        </Text>
                        
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => addToCart(item)}>
                          <Plus size={16} color="white" />
                        </TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => addToCart(item)}>
                        <Plus size={20} color="white" />
                      </TouchableOpacity>
                    )}
                  </View>
                ) : (
                  <View style={styles.unavailableButton}>
                    <Text style={styles.unavailableText}>Out of Stock</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        ))}
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Cart Button */}
      {cart.length > 0 && (
        <TouchableOpacity style={styles.cartButton} onPress={placeOrder}>
          <View style={styles.cartButtonContent}>
            <ShoppingCart size={24} color="white" />
            <View style={styles.cartInfo}>
              <Text style={styles.cartItemCount}>{getTotalItems()} items</Text>
              <Text style={styles.cartTotal}>₹{getTotalPrice()}</Text>
            </View>
            <Text style={styles.placeOrderText}>Place Order</Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#0F0F0F' : '#F8FAFC',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
  categoriesContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    marginRight: 12,
    borderWidth: 1,
    borderColor: isDark ? '#2D2D2D' : '#E5E7EB',
  },
  categoryButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: isDark ? 'white' : '#6B7280',
  },
  categoryTextActive: {
    color: 'white',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  itemImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  itemContent: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginLeft: 4,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  itemDescription: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeContainer: {
    backgroundColor: isDark ? '#2D2D2D' : '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  prepTime: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    fontWeight: '600',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    paddingHorizontal: 16,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unavailableButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  unavailableText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  cartButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#00D084',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cartButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cartInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cartItemCount: {
    color: 'white',
    fontSize: 12,
    opacity: 0.8,
  },
  cartTotal: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeOrderText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});