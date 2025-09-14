import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChartBar as BarChart3, TrendingUp, Users, Clock, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, RefreshCw, Eye, Settings } from 'lucide-react-native';

interface QueueItem {
  id: string;
  customerName: string;
  orderItems: string[];
  orderValue: number;
  waitTime: number;
  position: number;
  status: 'waiting' | 'preparing' | 'ready' | 'completed';
}

interface Analytics {
  totalOrders: number;
  revenue: number;
  avgWaitTime: number;
  customerSatisfaction: number;
  popularItems: { name: string; count: number }[];
  peakHours: { hour: string; orders: number }[];
}

const mockQueue: QueueItem[] = [
  {
    id: '1',
    customerName: 'Alice Johnson',
    orderItems: ['Chicken Biryani', 'Lassi'],
    orderValue: 160,
    waitTime: 15,
    position: 1,
    status: 'preparing',
  },
  {
    id: '2',
    customerName: 'Bob Smith',
    orderItems: ['Masala Dosa', 'Coffee'],
    orderValue: 100,
    waitTime: 8,
    position: 2,
    status: 'waiting',
  },
  {
    id: '3',
    customerName: 'Carol Davis',
    orderItems: ['Paneer Curry', 'Naan'],
    orderValue: 140,
    waitTime: 12,
    position: 3,
    status: 'waiting',
  },
  {
    id: '4',
    customerName: 'David Wilson',
    orderItems: ['Sandwich', 'Juice'],
    orderValue: 80,
    waitTime: 5,
    position: 4,
    status: 'ready',
  },
];

const mockAnalytics: Analytics = {
  totalOrders: 156,
  revenue: 18500,
  avgWaitTime: 8.5,
  customerSatisfaction: 4.7,
  popularItems: [
    { name: 'Chicken Biryani', count: 45 },
    { name: 'Masala Dosa', count: 38 },
    { name: 'Paneer Curry', count: 32 },
    { name: 'Sandwich', count: 28 },
  ],
  peakHours: [
    { hour: '12:00', orders: 42 },
    { hour: '13:00', orders: 38 },
    { hour: '14:00', orders: 35 },
    { hour: '19:00', orders: 41 },
  ],
};

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [queue, setQueue] = useState<QueueItem[]>(mockQueue);
  const [analytics, setAnalytics] = useState<Analytics>(mockAnalytics);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setQueue(prev => 
        prev.map(item => ({
          ...item,
          waitTime: Math.max(0, item.waitTime - 0.1),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const updateOrderStatus = (orderId: string, newStatus: QueueItem['status']) => {
    setQueue(prev => 
      prev.map(item => 
        item.id === orderId ? { ...item, status: newStatus } : item
      )
    );
    
    Alert.alert(
      'Status Updated',
      `Order #${orderId} status updated to ${newStatus}`,
      [{ text: 'OK' }]
    );
  };

  const refreshData = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('Data Refreshed', 'Dashboard data has been updated');
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return '#6B7280';
      case 'preparing':
        return '#2E5BFF';
      case 'ready':
        return '#FF6B35';
      case 'completed':
        return '#00D084';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'Waiting';
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready';
      case 'completed':
        return 'Completed';
      default:
        return 'Unknown';
    }
  };

  const styles = createStyles(isDark);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={isDark ? ['#1A1A1A', '#2D2D2D'] : ['#6366F1', '#8B5CF6']}
        style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Staff Dashboard</Text>
            <Text style={styles.headerSubtitle}>Main Campus Canteen</Text>
          </View>
          <TouchableOpacity style={styles.refreshButton} onPress={refreshData}>
            <RefreshCw size={24} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Key Metrics */}
        <View style={styles.metricsContainer}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <BarChart3 size={24} color="#2E5BFF" />
              <Text style={styles.metricNumber}>{analytics.totalOrders}</Text>
              <Text style={styles.metricLabel}>Total Orders</Text>
            </View>
            
            <View style={styles.metricCard}>
              <TrendingUp size={24} color="#00D084" />
              <Text style={styles.metricNumber}>₹{analytics.revenue.toLocaleString()}</Text>
              <Text style={styles.metricLabel}>Revenue</Text>
            </View>
            
            <View style={styles.metricCard}>
              <Clock size={24} color="#FF6B35" />
              <Text style={styles.metricNumber}>{analytics.avgWaitTime}m</Text>
              <Text style={styles.metricLabel}>Avg Wait Time</Text>
            </View>
            
            <View style={styles.metricCard}>
              <Users size={24} color="#8B5CF6" />
              <Text style={styles.metricNumber}>{analytics.customerSatisfaction}</Text>
              <Text style={styles.metricLabel}>Satisfaction</Text>
            </View>
          </View>
        </View>

        {/* Current Queue */}
        <View style={styles.queueContainer}>
          <View style={styles.queueHeader}>
            <Text style={styles.sectionTitle}>Current Queue</Text>
            <View style={styles.queueStats}>
              <Text style={styles.queueCount}>{queue.length} orders</Text>
            </View>
          </View>
          
          {queue.map((item) => (
            <View key={item.id} style={styles.queueItem}>
              <View style={styles.queueItemHeader}>
                <View style={styles.customerInfo}>
                  <Text style={styles.customerName}>{item.customerName}</Text>
                  <Text style={styles.positionText}>Position #{item.position}</Text>
                </View>
                
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
                </View>
              </View>
              
              <Text style={styles.orderItems}>{item.orderItems.join(', ')}</Text>
              
              <View style={styles.queueItemFooter}>
                <Text style={styles.orderValue}>₹{item.orderValue}</Text>
                <Text style={styles.waitTime}>{Math.ceil(item.waitTime)}m remaining</Text>
              </View>
              
              <View style={styles.actionButtons}>
                {item.status === 'waiting' && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: '#2E5BFF' }]}
                    onPress={() => updateOrderStatus(item.id, 'preparing')}>
                    <Text style={styles.actionButtonText}>Start Preparing</Text>
                  </TouchableOpacity>
                )}
                
                {item.status === 'preparing' && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: '#FF6B35' }]}
                    onPress={() => updateOrderStatus(item.id, 'ready')}>
                    <Text style={styles.actionButtonText}>Mark Ready</Text>
                  </TouchableOpacity>
                )}
                
                {item.status === 'ready' && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: '#00D084' }]}
                    onPress={() => updateOrderStatus(item.id, 'completed')}>
                    <Text style={styles.actionButtonText}>Complete Order</Text>
                  </TouchableOpacity>
                )}
                
                <TouchableOpacity style={styles.viewButton}>
                  <Eye size={16} color="#6B7280" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Analytics */}
        <View style={styles.analyticsContainer}>
          <Text style={styles.sectionTitle}>Analytics</Text>
          
          <View style={styles.analyticsGrid}>
            <View style={styles.analyticsCard}>
              <Text style={styles.cardTitle}>Popular Items</Text>
              {analytics.popularItems.map((item, index) => (
                <View key={index} style={styles.popularItem}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemCount}>{item.count}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.analyticsCard}>
              <Text style={styles.cardTitle}>Peak Hours</Text>
              {analytics.peakHours.map((hour, index) => (
                <View key={index} style={styles.peakHour}>
                  <Text style={styles.hourTime}>{hour.hour}</Text>
                  <View style={styles.orderBar}>
                    <View 
                      style={[
                        styles.orderBarFill, 
                        { width: `${(hour.orders / 50) * 100}%` }
                      ]} 
                    />
                    <Text style={styles.orderCount}>{hour.orders}</Text>
                  </View>
                </View>
              ))}
            </View>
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  refreshButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 12,
  },
  metricsContainer: {
    marginBottom: 24,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginTop: 8,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    textAlign: 'center',
  },
  queueContainer: {
    marginBottom: 24,
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  queueStats: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  queueCount: {
    fontSize: 12,
    fontWeight: '600',
    color: isDark ? 'white' : '#1F2937',
  },
  queueItem: {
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
  queueItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 2,
  },
  positionText: {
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
  queueItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  waitTime: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  viewButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: isDark ? '#2D2D2D' : '#F3F4F6',
  },
  analyticsContainer: {
    marginBottom: 24,
  },
  analyticsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  analyticsCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 12,
  },
  popularItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#2D2D2D' : '#F3F4F6',
  },
  itemName: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    flex: 1,
  },
  itemCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B35',
  },
  peakHour: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  hourTime: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    width: 50,
  },
  orderBar: {
    flex: 1,
    height: 16,
    backgroundColor: isDark ? '#2D2D2D' : '#F3F4F6',
    borderRadius: 8,
    marginLeft: 8,
    position: 'relative',
    justifyContent: 'center',
  },
  orderBarFill: {
    height: '100%',
    backgroundColor: '#2E5BFF',
    borderRadius: 8,
    position: 'absolute',
    left: 0,
  },
  orderCount: {
    fontSize: 10,
    fontWeight: '600',
    color: isDark ? 'white' : '#1F2937',
    textAlign: 'center',
  },
});