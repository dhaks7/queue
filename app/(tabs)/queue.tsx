import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { Clock, Users, Zap, Bell } from 'lucide-react-native';

interface QueueItem {
  tokenNumber: string;
  customerName: string;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served';
  estimatedTime: number;
  items: string[];
  orderTime: Date;
}

const MOCK_QUEUE_DATA: QueueItem[] = [
  {
    tokenNumber: 'T001',
    customerName: 'Current Order',
    status: 'Ready',
    estimatedTime: 0,
    items: ['Dosa', 'Filter Coffee'],
    orderTime: new Date(),
  },
  {
    tokenNumber: 'T002',
    customerName: 'Rahul Sharma',
    status: 'Preparing',
    estimatedTime: 5,
    items: ['Chole Bhature', 'Lassi'],
    orderTime: new Date(),
  },
  {
    tokenNumber: 'T003',
    customerName: 'Priya Patel',
    status: 'Pending',
    estimatedTime: 12,
    items: ['Idli Sambar', 'Orange Juice'],
    orderTime: new Date(),
  },
  {
    tokenNumber: 'T004',
    customerName: 'Your Order',
    status: 'Pending',
    estimatedTime: 18,
    items: ['Rajma Rice', 'Gulab Jamun'],
    orderTime: new Date(),
  },
];

export default function QueueScreen() {
  const [queueData, setQueueData] = useState<QueueItem[]>(MOCK_QUEUE_DATA);
  const [currentServing, setCurrentServing] = useState('T001');
  const [refreshing, setRefreshing] = useState(false);
  const [myOrder, setMyOrder] = useState<QueueItem | null>(
    MOCK_QUEUE_DATA.find(item => item.customerName === 'Your Order') || null
  );

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return '#27AE60';
      case 'Preparing':
        return '#F39C12';
      case 'Pending':
        return '#E74C3C';
      case 'Served':
        return '#95A5A6';
      default:
        return '#BDC3C7';
    }
  };

  const getQueuePosition = () => {
    if (!myOrder) return 0;
    return queueData.findIndex(item => item.customerName === 'Your Order') + 1;
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Queue Status</Text>
        <View style={styles.currentServing}>
          <Text style={styles.currentServingLabel}>Now Serving:</Text>
          <Text style={styles.currentServingNumber}>{currentServing}</Text>
        </View>
      </View>

      {/* My Order Status */}
      {myOrder && (
        <View style={styles.myOrderCard}>
          <View style={styles.myOrderHeader}>
            <Text style={styles.myOrderTitle}>Your Order</Text>
            <TouchableOpacity style={styles.notificationButton}>
              <Bell size={20} color="#FF6B35" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.orderDetails}>
            <View style={styles.tokenBadge}>
              <Text style={styles.tokenText}>{myOrder.tokenNumber}</Text>
            </View>
            <View style={styles.orderInfo}>
              <Text style={styles.orderStatus}>
                Status: <Text style={{ color: getStatusColor(myOrder.status) }}>
                  {myOrder.status}
                </Text>
              </Text>
              <Text style={styles.queuePosition}>
                Position: #{getQueuePosition()} in queue
              </Text>
              <Text style={styles.estimatedTime}>
                <Clock size={16} color="#666" /> ~{myOrder.estimatedTime} min wait
              </Text>
            </View>
          </View>

          <View style={styles.orderItems}>
            <Text style={styles.orderItemsTitle}>Items Ordered:</Text>
            {myOrder.items.map((item, index) => (
              <Text key={index} style={styles.orderItem}>• {item}</Text>
            ))}
          </View>

          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { 
                  width: myOrder.status === 'Pending' ? '25%' : 
                         myOrder.status === 'Preparing' ? '75%' : 
                         myOrder.status === 'Ready' ? '100%' : '100%'
                }
              ]} 
            />
          </View>
        </View>
      )}

      {/* Queue Overview */}
      <View style={styles.queueOverview}>
        <View style={styles.overviewCard}>
          <Users size={24} color="#4ECDC4" />
          <Text style={styles.overviewNumber}>{queueData.length}</Text>
          <Text style={styles.overviewLabel}>Orders in Queue</Text>
        </View>
        
        <View style={styles.overviewCard}>
          <Clock size={24} color="#FF8B94" />
          <Text style={styles.overviewNumber}>
            {Math.round(queueData.reduce((sum, item) => sum + item.estimatedTime, 0) / queueData.length)}
          </Text>
          <Text style={styles.overviewLabel}>Avg Wait (min)</Text>
        </View>
        
        <View style={styles.overviewCard}>
          <Zap size={24} color="#FFE66D" />
          <Text style={styles.overviewNumber}>85%</Text>
          <Text style={styles.overviewLabel}>Efficiency</Text>
        </View>
      </View>

      {/* Live Queue */}
      <View style={styles.queueSection}>
        <Text style={styles.sectionTitle}>Live Queue</Text>
        
        {queueData.map((item, index) => (
          <View key={item.tokenNumber} style={[
            styles.queueItem,
            item.customerName === 'Your Order' && styles.myOrderHighlight
          ]}>
            <View style={styles.queueItemHeader}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
              <Text style={styles.tokenNumber}>{item.tokenNumber}</Text>
            </View>
            
            <Text style={styles.customerName}>
              {item.customerName === 'Your Order' ? '🟢 Your Order' : item.customerName}
            </Text>
            
            <View style={styles.queueItemDetails}>
              <Text style={styles.itemsList}>
                {item.items.join(', ')}
              </Text>
              <Text style={styles.waitTime}>
                {item.estimatedTime === 0 ? 'Ready!' : `~${item.estimatedTime} min`}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* AI Insights */}
      <View style={styles.aiInsights}>
        <Text style={styles.sectionTitle}>🤖 AI Insights</Text>
        
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Peak Hours Prediction</Text>
          <Text style={styles.insightText}>
            Expected rush between 12:30-1:30 PM. Consider ordering early!
          </Text>
        </View>
        
        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>Popular Items Today</Text>
          <Text style={styles.insightText}>
            🔥 Dosa, Chole Bhature, and Samosas are trending today
          </Text>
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
    backgroundColor: '#4ECDC4',
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  currentServing: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    borderRadius: 8,
  },
  currentServingLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 10,
  },
  currentServingNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  myOrderCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B35',
  },
  myOrderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  myOrderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  notificationButton: {
    padding: 5,
  },
  orderDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  tokenBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 15,
  },
  tokenText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  orderInfo: {
    flex: 1,
  },
  orderStatus: {
    fontSize: 14,
    marginBottom: 2,
  },
  queuePosition: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  estimatedTime: {
    fontSize: 14,
    color: '#666',
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderItems: {
    marginBottom: 15,
  },
  orderItemsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  orderItem: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#27AE60',
  },
  queueOverview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  overviewCard: {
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
  overviewNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  overviewLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 2,
  },
  queueSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  queueItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  myOrderHighlight: {
    borderLeftWidth: 4,
    borderLeftColor: '#27AE60',
    backgroundColor: '#F0FFF4',
  },
  queueItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  tokenNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  queueItemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemsList: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  waitTime: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  aiInsights: {
    padding: 20,
  },
  insightCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  insightText: {
    fontSize: 14,
    color: '#666',
  },
});