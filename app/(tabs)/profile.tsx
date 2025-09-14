import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  useColorScheme,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Clock, Bell, CreditCard, Settings, CircleHelp as HelpCircle, LogOut, ChevronRight, Star, MapPin } from 'lucide-react-native';

interface Order {
  id: string;
  items: string[];
  total: number;
  status: 'completed' | 'preparing' | 'ready';
  timestamp: Date;
  estimatedTime?: number;
}

const recentOrders: Order[] = [
  {
    id: '1234',
    items: ['Chicken Biryani', 'Mango Lassi'],
    total: 160,
    status: 'completed',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '1235',
    items: ['Masala Dosa', 'Filter Coffee'],
    total: 100,
    status: 'ready',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    estimatedTime: 5,
  },
  {
    id: '1236',
    items: ['Paneer Butter Masala', 'Naan', 'Lassi'],
    total: 180,
    status: 'preparing',
    timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    estimatedTime: 15,
  },
];

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ago`;
    }
    return `${minutes}m ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#00D084';
      case 'ready':
        return '#FF6B35';
      case 'preparing':
        return '#2E5BFF';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'ready':
        return 'Ready for Pickup';
      case 'preparing':
        return 'Preparing';
      default:
        return 'Unknown';
    }
  };

  const styles = createStyles(isDark);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={isDark ? ['#1A1A1A', '#2D2D2D'] : ['#00D084', '#00B068']}
        style={styles.header}>
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <User size={32} color="white" />
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>John Doe</Text>
            <Text style={styles.userEmail}>john.doe@university.edu</Text>
            <Text style={styles.userId}>Student ID: ST2024001</Text>
          </View>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>47</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>₹2,340</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Recent Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          
          {recentOrders.map((order) => (
            <TouchableOpacity key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View style={styles.orderInfo}>
                  <Text style={styles.orderId}>Order #{order.id}</Text>
                  <Text style={styles.orderTime}>{formatTime(order.timestamp)}</Text>
                </View>
                
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(order.status)}</Text>
                </View>
              </View>
              
              <Text style={styles.orderItems}>{order.items.join(', ')}</Text>
              
              <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>₹{order.total}</Text>
                {order.estimatedTime && (
                  <View style={styles.timeInfo}>
                    <Clock size={14} color="#FF6B35" />
                    <Text style={styles.estimatedTime}>{order.estimatedTime} min</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Bell size={24} color={isDark ? 'white' : '#1F2937'} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingDescription}>Get notified about order updates</Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#D1D5DB', true: '#FF6B35' }}
                thumbColor="white"
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <MapPin size={24} color={isDark ? 'white' : '#1F2937'} />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Location Services</Text>
                  <Text style={styles.settingDescription}>Help us find your nearest canteen</Text>
                </View>
              </View>
              <Switch
                value={locationEnabled}
                onValueChange={setLocationEnabled}
                trackColor={{ false: '#D1D5DB', true: '#FF6B35' }}
                thumbColor="white"
              />
            </View>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <View style={styles.menuCard}>
            <TouchableOpacity style={styles.menuItem}>
              <CreditCard size={24} color={isDark ? 'white' : '#1F2937'} />
              <Text style={styles.menuText}>Payment Methods</Text>
              <ChevronRight size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem}>
              <Star size={24} color={isDark ? 'white' : '#1F2937'} />
              <Text style={styles.menuText}>Rate & Review</Text>
              <ChevronRight size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem}>
              <Settings size={24} color={isDark ? 'white' : '#1F2937'} />
              <Text style={styles.menuText}>Settings</Text>
              <ChevronRight size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem}>
              <HelpCircle size={24} color={isDark ? 'white' : '#1F2937'} />
              <Text style={styles.menuText}>Help & Support</Text>
              <ChevronRight size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
              <LogOut size={24} color="#EF4444" />
              <Text style={[styles.menuText, styles.logoutText]}>Log Out</Text>
              <ChevronRight size={20} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#0F0F0F' : '#F8FAFC',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 2,
  },
  userId: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 12,
  },
  orderCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  orderItems: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  estimatedTime: {
    fontSize: 12,
    color: '#FF6B35',
    fontWeight: '600',
    marginLeft: 4,
  },
  settingsCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#2D2D2D' : '#F3F4F6',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  menuCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#2D2D2D' : '#F3F4F6',
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: isDark ? 'white' : '#1F2937',
    flex: 1,
    marginLeft: 12,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#EF4444',
  },
});