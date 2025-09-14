import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const StaffDashboard: React.FC = () => {
  const [currentTokenServing, setCurrentTokenServing] = useState(101);
  const [dashboardStats] = useState({
    totalOrders: 156,
    revenue: 18500,
    avgWaitTime: 8.5,
    satisfaction: 4.7
  });

  const [liveOrders, setLiveOrders] = useState([
    {
      id: '1',
      tokenNumber: 101,
      customerName: 'Alice Johnson',
      department: 'Computer Science',
      items: ['Chicken Biryani'],
      total: 160,
      status: 'Preparing' as const,
      estimatedTime: 3,
      queuePosition: 1
    },
    {
      id: '2',
      tokenNumber: 102,
      customerName: 'Bob Smith',
      department: 'Mechanical Engineering',
      items: ['Masala Dosa'],
      total: 80,
      status: 'Pending' as const,
      estimatedTime: 7,
      queuePosition: 2
    },
    {
      id: '3',
      tokenNumber: 103,
      customerName: 'Carol Davis',
      department: 'Electronics',
      items: ['Paneer Butter Masala'],
      total: 120,
      status: 'Ready' as const,
      estimatedTime: 0,
      queuePosition: 3
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
      case 'Preparing': return { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' };
      case 'Ready': return { bg: '#D1FAE5', text: '#065F46', border: '#A7F3D0' };
      case 'Served': return { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' };
      default: return { bg: '#F3F4F6', text: '#374151', border: '#D1D5DB' };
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

  const handleStatusUpdate = (orderId: string, currentStatus: string) => {
    const nextStatus = getNextStatus(currentStatus);
    
    setLiveOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: nextStatus as any } : order
      )
    );
    
    if (nextStatus === 'Served') {
      setCurrentTokenServing(prev => prev + 1);
      Alert.alert('Order Served', `Order has been marked as served!`);
    } else {
      Alert.alert('Status Updated', `Order status updated to ${nextStatus}`);
    }
  };

  const getActionText = (status: string) => {
    switch (status) {
      case 'Pending': return 'Start Preparing';
      case 'Preparing': return 'Mark Ready';
      case 'Ready': return 'Mark Served';
      default: return 'Complete';
    }
  };

  const getActionColor = (status: string) => {
    switch (status) {
      case 'Pending': return '#3B82F6';
      case 'Preparing': return '#10B981';
      case 'Ready': return '#F97316';
      default: return '#6B7280';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#8B5CF6', '#3B82F6']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>📊</Text>
          <Text style={styles.headerTitle}>Staff Dashboard</Text>
        </View>
        <Text style={styles.headerSubtitle}>Main Campus Canteen</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Overview */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <View style={styles.statContent}>
                <Text style={[styles.statValue, { color: '#2563EB' }]}>{dashboardStats.totalOrders}</Text>
                <Text style={styles.statLabel}>Total Orders</Text>
              </View>
              <Text style={styles.statIcon}>📦</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statContent}>
                <Text style={[styles.statValue, { color: '#059669' }]}>₹{dashboardStats.revenue.toLocaleString()}</Text>
                <Text style={styles.statLabel}>Revenue</Text>
              </View>
              <Text style={styles.statIcon}>💰</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statContent}>
                <Text style={[styles.statValue, { color: '#F97316' }]}>{dashboardStats.avgWaitTime}m</Text>
                <Text style={styles.statLabel}>Avg Wait Time</Text>
              </View>
              <Text style={styles.statIcon}>🕒</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statContent}>
                <Text style={[styles.statValue, { color: '#8B5CF6' }]}>{dashboardStats.satisfaction}</Text>
                <Text style={styles.statLabel}>Satisfaction</Text>
              </View>
              <Text style={styles.statIcon}>👥</Text>
            </View>
          </View>
        </View>

        {/* Current Queue */}
        <View style={styles.queueSection}>
          <View style={styles.queueHeader}>
            <Text style={styles.sectionTitle}>Current Queue</Text>
            <View style={styles.queueBadge}>
              <Text style={styles.queueBadgeText}>{liveOrders.length} orders</Text>
            </View>
          </View>

          <View style={styles.currentServing}>
            <View style={styles.servingIcon}>
              <Text style={styles.servingNumber}>#{currentTokenServing}</Text>
            </View>
            <View style={styles.servingInfo}>
              <Text style={styles.servingTitle}>Currently Serving</Text>
              <Text style={styles.servingSubtitle}>Token #{currentTokenServing}</Text>
            </View>
            <View style={styles.servingStats}>
              <Text style={styles.servingValue}>{currentTokenServing}</Text>
              <Text style={styles.servingLabel}>Now serving</Text>
            </View>
          </View>

          <View style={styles.ordersList}>
            {liveOrders.map((order) => {
              const statusColors = getStatusColor(order.status);
              return (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderHeader}>
                    <View style={styles.orderInfo}>
                      <View style={styles.orderToken}>
                        <Text style={styles.orderTokenText}>#{order.tokenNumber}</Text>
                      </View>
                      <View style={styles.orderDetails}>
                        <Text style={styles.orderCustomer}>{order.customerName}</Text>
                        <Text style={styles.orderPosition}>Position #{order.queuePosition}</Text>
                      </View>
                    </View>
                    <View style={styles.orderMeta}>
                      <Text style={styles.orderTotal}>₹{order.total}</Text>
                      <Text style={styles.orderTime}>{order.estimatedTime} min remaining</Text>
                    </View>
                  </View>

                  <View style={styles.orderItems}>
                    {order.items.map((item, index) => (
                      <View key={index} style={styles.orderItem}>
                        <Text style={styles.orderItemText}>{item}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.orderActions}>
                    <View style={[
                      styles.statusBadge,
                      {
                        backgroundColor: statusColors.bg,
                        borderColor: statusColors.border
                      }
                    ]}>
                      <Text style={[styles.statusText, { color: statusColors.text }]}>
                        {order.status}
                      </Text>
                    </View>
                    
                    {order.status !== 'Served' && (
                      <TouchableOpacity
                        onPress={() => handleStatusUpdate(order.id, order.status)}
                        style={[
                          styles.actionButton,
                          { backgroundColor: getActionColor(order.status) }
                        ]}
                      >
                        <Text style={styles.actionButtonText}>
                          ▶️ {getActionText(order.status)}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          {liveOrders.length === 0 && (
            <View style={styles.emptyQueue}>
              <Text style={styles.emptyIcon}>✅</Text>
              <Text style={styles.emptyTitle}>All caught up!</Text>
              <Text style={styles.emptyText}>No orders in the queue right now</Text>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>⚠️</Text>
              <Text style={styles.actionLabel}>Alert Kitchen</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>🕒</Text>
              <Text style={styles.actionLabel}>Update Times</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>📦</Text>
              <Text style={styles.actionLabel}>Update Stock</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionLabel}>View Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  headerIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    margin: '1%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  statIcon: {
    fontSize: 32,
  },
  queueSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  queueBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  queueBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1E40AF',
  },
  currentServing: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  servingIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  servingNumber: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  servingInfo: {
    flex: 1,
  },
  servingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  servingSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  servingStats: {
    alignItems: 'flex-end',
  },
  servingValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 2,
  },
  servingLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  ordersList: {
    gap: 16,
  },
  orderCard: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  orderToken: {
    width: 40,
    height: 40,
    backgroundColor: '#FED7AA',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderTokenText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#C2410C',
  },
  orderDetails: {
    flex: 1,
  },
  orderCustomer: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  orderPosition: {
    fontSize: 12,
    color: '#6B7280',
  },
  orderMeta: {
    alignItems: 'flex-end',
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  orderItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  orderItem: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  orderItemText: {
    fontSize: 12,
    color: '#6B7280',
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },
  emptyQueue: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
  },
  actionsSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  actionCard: {
    width: '48%',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    alignItems: 'center',
    margin: '1%',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
  },
});

export default StaffDashboard;