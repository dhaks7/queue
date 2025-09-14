import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import MenuScreen from './components/MenuScreen';
import QueueScreen from './components/QueueScreen';
import ProfileScreen from './components/ProfileScreen';
import StaffDashboard from './components/StaffDashboard';
import CheckoutModal from './components/CheckoutModal';

import { OrderItem, Order } from './types';
import { useNotifications } from './hooks/useNotifications';

const Tab = createBottomTabNavigator();

export default function App() {
  const [isStaff, setIsStaff] = useState(false);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const { sendOrderNotification } = useNotifications();

  useEffect(() => {
    // Load saved data
    loadAppData();
  }, []);

  const loadAppData = async () => {
    try {
      const savedIsStaff = await AsyncStorage.getItem('isStaff');
      if (savedIsStaff) {
        setIsStaff(JSON.parse(savedIsStaff));
      }
    } catch (error) {
      console.error('Error loading app data:', error);
    }
  };

  const toggleUserRole = async () => {
    const newRole = !isStaff;
    setIsStaff(newRole);
    try {
      await AsyncStorage.setItem('isStaff', JSON.stringify(newRole));
    } catch (error) {
      console.error('Error saving role:', error);
    }
    
    Alert.alert(
      'Role Changed',
      `Switched to ${newRole ? 'Staff' : 'Student'} view`,
      [{ text: 'OK' }]
    );
  };

  const handleAddToCart = (item: OrderItem) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(cartItem => cartItem.menuItem.id === item.menuItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        updated[existingIndex].subtotal += item.subtotal;
        return updated;
      }
      return [...prev, item];
    });

    // Show checkout modal
    setShowCheckout(true);
  };

  const handlePlaceOrder = async (orderData: any) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      ...orderData,
      queuePosition: orders.length + 1,
      estimatedTime: orderData.items.reduce((total: number, item: OrderItem) => 
        total + item.menuItem.prepTime * item.quantity, 0)
    };

    setOrders(prev => [...prev, newOrder]);
    setCart([]);
    
    // Store token for queue page
    try {
      await AsyncStorage.setItem('userToken', newOrder.tokenNumber.toString());
    } catch (error) {
      console.error('Error saving token:', error);
    }
  };

  const getTabBarIcon = (routeName: string, focused: boolean) => {
    const icons = {
      Menu: focused ? '🍽️' : '🍽️',
      Queue: focused ? '🕒' : '🕒',
      Profile: focused ? '👤' : '👤',
      Dashboard: focused ? '📊' : '📊',
      Orders: focused ? '📋' : '📋'
    };
    return icons[routeName as keyof typeof icons] || '📱';
  };

  const StudentTabs = () => (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => getTabBarIcon(route.name, focused),
        tabBarActiveTintColor: '#F97316',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Menu">
        {() => <MenuScreen onAddToCart={handleAddToCart} />}
      </Tab.Screen>
      <Tab.Screen name="Queue" component={QueueScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );

  const StaffTabs = () => (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => getTabBarIcon(route.name, focused),
        tabBarActiveTintColor: '#8B5CF6',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={StaffDashboard} />
      <Tab.Screen name="Orders" component={StaffDashboard} />
    </Tab.Navigator>
  );

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      
      {isStaff ? <StaffTabs /> : <StudentTabs />}

      <CheckoutModal
        isVisible={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartItems={cart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Role Switcher - Remove in production */}
      {/* <TouchableOpacity
        onPress={toggleUserRole}
        style={{
          position: 'absolute',
          top: 50,
          right: 20,
          backgroundColor: 'white',
          paddingHorizontal: 16,
          paddingVertical: 8,
          borderRadius: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#374151' }}>
          Switch to {isStaff ? 'Student' : 'Staff'}
        </Text>
      </TouchableOpacity> */}
    </NavigationContainer>
  );
}