import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { ChefHat, Clock, CircleCheck as CheckCircle, Circle as XCircle, Users, TrendingUp, ChartBar as BarChart3, Bell } from 'lucide-react-native';

interface StaffOrder {
  id: string;
  tokenNumber: string;
  customerName: string;
  department: string;
  items: Array<{
    name: string;
    quantity: number;
    customizations?: string[];
  }>;
  totalAmount: number;
  orderTime: Date;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served';
  estimatedTime: number;
}

const MOCK_STAFF_ORDERS: StaffOrder[] = [
  {
    id: '1',
    tokenNumber: 'T001',
    customerName: 'Rahul Sharma',
    department: 'Computer Science',
    items: [
      { name: 'Dosa', quantity: 2, customizations: ['Extra Sambar'] },
      { name: 'Filter Coffee', quantity: 1 }
    ],
    totalAmount: 120,
    orderTime: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    status: 'Preparing',
    estimatedTime: 5,
  },
  {
    id: '2',
    tokenNumber: 'T002',
    customerName: 'Priya Patel',
    department: 'Electronics',
    items: [
      { name: 'Chole Bhature', quantity: 1 },
      { name: 'Lassi', quantity: 1, customizations: ['Sweet'] }
    ],
    totalAmount: 110,
    orderTime: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    status: 'Pending',
    estimatedTime: 12,
  },
  {
    id: '3',
    tokenNumber: 'T003',
    customerName: 'Amit Kumar',
    department: 'Mechanical',
    items: [
      { name: 'Rajma Rice', quantity: 1 },
      { name: 'Gulab Jamun', quantity: 2 }
    ],
    totalAmount: 135,
    orderTime: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    status: 'Ready',
    estimatedTime: 0,
  },
];

const ANALYTICS_DATA = {
  todayOrders: 47,
  totalRevenue: 5840,
  avgWaitTime: 8.5,
  peakHour: '1:00 PM',
  popularItems: [
    { name: 'Dosa', count: 15 },
    { name: 'Chole Bhature', count: 12 },
    { name: 'Samosa', count: 18 },
  ]
};

export default function StaffDashboard() {
  const [orders, setOrders] = useState<StaffOrder[]>(MOCK_STAFF_ORDERS);
  const [refreshing, setRefreshing] = useState(false);
  const [currentServing, setCurrentServing] = useState('T001');

  const updateOrderStatus = (orderId: string, newStatus: StaffOrder['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? { ...order, status: newStatus, estimatedTime: newStatus === 'Ready' ? 0 : order.estimatedTime }
          : order
      )
    );
    
    // Send notification to customer
    const order = orders.find(o => o.id === orderId);
    if (order) {
      Alert.alert(
        'Status Updated',
        `Order ${order.tokenNumber} marked as ${newStatus}. Customer will be notified.`
      );
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return '#E74C3C';
      case 'Preparing': return '#F39C12';
      case 'Ready': return '#27AE60';
      case 'Served': return '#95A5A6';
      default: return '#BDC3C7';
    }
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'Pending': return 'Preparing';
      case 'Preparing': return 'Ready';
      case 'Ready': return 'Served';
      default: return currentStatus;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const pendingOrders = orders.filter(order => order.status === 'Pending').length;
  const preparingOrders = orders.filter(order => order.status === 'Preparing').length;
  const readyOrders = orders.filter(order => order.status === 'Ready').length;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Staff Dashboard</Text>
          <Text style={styles.headerSubtitle}>Manage orders and queue</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Bell size={24} color="#FFFFFF" />
          {(pendingOrders + preparingOrders) > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>{pendingOrders + preparingOrders}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Current Serving */}
      <View style={styles.currentServingCard}>
        <Text style={styles.currentServingTitle}>Currently Serving</Text>
        <Text style={styles.currentServingToken}>{currentServing}</Text>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            const nextToken = `T${String(parseInt(currentServing.slice(1)) + 1).padStart(3, '0')}`;
            setCurrentServing(nextToken);
            Alert.alert('Next Token', `Now serving ${nextToken}`);
          }}
        >
          <Text style={styles.nextButtonText}>Call Next</Text>
        </TouchableOpacity>
      </View>

      {/* Analytics Cards */}
      <View style={styles.analyticsContainer}>
        <View style={styles.analyticsCard}>
          <Users size={24} color="#4ECDC4" />
          <Text style={styles.analyticsNumber}>{ANALYTICS_DATA.todayOrders}</Text>
          <Text style={styles.analyticsLabel}>Today's Orders</Text>
        </View>
        
        <View style={styles.analyticsCard}>
          <TrendingUp size={24} color="#27AE60" />
          <Text style={styles.analyticsNumber}>₹{ANALYTICS_DATA.totalRevenue}</Text>
          <Text style={styles.analyticsLabel}>Revenue</Text>
        </View>
        
        <View style={styles.analyticsCard}>
          <Clock size={24} color="#FF8B94" />
          <Text style={styles.analyticsNumber}>{ANALYTICS_DATA.avgWaitTime}m</Text>
          <Text style={styles.analyticsLabel}>Avg Wait</Text>
        </View>
      </View>

      {/* Queue Status */}
      <View style={styles.queueStatus}>
        <Text style={styles.sectionTitle}>Queue Status</Text>
        <View style={styles.statusRow}>
          <View style={styles.statusItem}>
            <Text style={styles.statusCount}>{pendingOrders}</Text>
            <Text style={styles.statusLabel}>Pending</Text>
            <View style={[styles.statusDot, { backgroundColor: '#E74C3C' }]} />
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusCount}>{preparingOrders}</Text>
            <Text style={styles.statusLabel}>Preparing</Text>
            <View style={[styles.statusDot, { backgroundColor: '#F39C12' }]} />
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusCount}>{readyOrders}</Text>
            <Text style={styles.statusLabel}>Ready</Text>
            <View style={[styles.statusDot, { backgroundColor: '#27AE60' }]} />
          </View>
        </View>
      </View>

      {/* Live Orders */}
      <View style={styles.ordersSection}>
        <Text style={styles.sectionTitle}>Live Orders</Text>
        
        {orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View style={styles.orderInfo}>
                <Text style={styles.tokenNumber}>{order.tokenNumber}</Text>
                <Text style={styles.customerName}>{order.customerName}</Text>
                <Text style={styles.department}>{order.department}</Text>
              </View>
              <View style={styles.orderMeta}>
                <Text style={styles.orderTime}>{formatTime(order.orderTime)}</Text>
                <Text style={styles.orderAmount}>₹{order.totalAmount}</Text>
              </View>
            </View>

            <View style={styles.orderItems}>
              {order.items.map((item, index) => (
                <View key={index} style={styles.orderItem}>
                  <Text style={styles.itemName}>
                    {item.quantity}x {item.name}
                  </Text>
                  {item.customizations && item.customizations.length > 0 && (
                    <Text style={styles.itemCustomizations}>
                      ({item.customizations.join(', ')})
                    </Text>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.orderActions}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                <Text style={styles.statusText}>{order.status}</Text>
              </View>
              
              {order.status !== 'Served' && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => updateOrderStatus(order.id, getNextStatus(order.status))}
                >
                  {order.status === 'Pending' && <ChefHat size={16} color="#FFFFFF" />}
                  {order.status === 'Preparing' && <CheckCircle size={16} color="#FFFFFF" />}
                  {order.status === 'Ready' && <Users size={16} color="#FFFFFF" />}
                  <Text style={styles.actionButtonText}>
                    {order.status === 'Pending' && 'Start Preparing'}
                    {order.status === 'Preparing' && 'Mark Ready'}
                    {order.status === 'Ready' && 'Mark Served'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </View>

      {/* Popular Items */}
      <View style={styles.popularItemsSection}>
        <Text style={styles.sectionTitle}>Popular Items Today</Text>
        <View style={styles.popularItemsCard}>
          {ANALYTICS_DATA.popularItems.map((item, index) => (
            <View key={index} style={styles.popularItem}>
              <Text style={styles.popularItemName}>{item.name}</Text>
              <View style={styles.popularItemBar}>
                <View 
                  style={[
                    styles.popularItemFill,
                    { width: `${(item.count / 20) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.popularItemCount}>{item.count}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#2C3E50',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#E74C3C',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  currentServingCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  currentServingTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  currentServingToken: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  nextButton: {
    backgroundColor: '#27AE60',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  analyticsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  analyticsCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  analyticsNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  queueStatus: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statusRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 8,
  },
  ordersSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  tokenNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  customerName: {
    fontSize: 16,
    color: '#333',
    marginTop: 2,
  },
  department: {
    fontSize: 14,
    color: '#666',
    marginTop: 1,
  },
  orderMeta: {
    alignItems: 'flex-end',
  },
  orderTime: {
    fontSize: 14,
    color: '#666',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27AE60',
    marginTop: 2,
  },
  orderItems: {
    marginBottom: 12,
  },
  orderItem: {
    marginBottom: 4,
  },
  itemName: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  itemCustomizations: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginLeft: 10,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionButton: {
    flexDirection: 'row',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  popularItemsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  popularItemsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  popularItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  popularItemName: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  popularItemBar: {
    flex: 2,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  popularItemFill: {
    height: '100%',
    backgroundColor: '#FF6B35',
  },
  popularItemCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 20,
    textAlign: 'right',
  },
});