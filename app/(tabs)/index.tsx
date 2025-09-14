import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  useColorScheme,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, Users, Bell, CircleCheck as CheckCircle } from 'lucide-react-native';

interface QueueData {
  position: number;
  estimatedWait: number;
  totalInQueue: number;
  isActive: boolean;
}

export default function QueueScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [queueData, setQueueData] = useState<QueueData>({
    position: 0,
    estimatedWait: 0,
    totalInQueue: 24,
    isActive: false,
  });

  const [currentlyServing, setCurrentlyServing] = useState(8);

  useEffect(() => {
    // Simulate real-time queue updates
    const interval = setInterval(() => {
      if (queueData.isActive) {
        setQueueData(prev => ({
          ...prev,
          position: Math.max(0, prev.position - Math.random() * 0.3),
          estimatedWait: Math.max(0, prev.estimatedWait - 0.5),
        }));
        setCurrentlyServing(prev => prev + Math.random() * 0.1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [queueData.isActive]);

  const joinQueue = () => {
    const newPosition = Math.floor(Math.random() * 15) + 10;
    const estimatedTime = newPosition * 2.5;
    
    setQueueData({
      position: newPosition,
      estimatedWait: estimatedTime,
      totalInQueue: queueData.totalInQueue + 1,
      isActive: true,
    });
    
    Alert.alert(
      'Joined Queue Successfully!',
      `Your position: #${newPosition}\nEstimated wait: ${estimatedTime.toFixed(0)} minutes`,
      [{ text: 'OK' }]
    );
  };

  const leaveQueue = () => {
    Alert.alert(
      'Leave Queue?',
      'Are you sure you want to leave the queue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Leave', 
          style: 'destructive',
          onPress: () => setQueueData(prev => ({ ...prev, isActive: false, position: 0 }))
        }
      ]
    );
  };

  const styles = createStyles(isDark);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={isDark ? ['#1A1A1A', '#2D2D2D'] : ['#FF6B35', '#FF8A65']}
        style={styles.header}>
        <Text style={styles.headerTitle}>Virtual Queue</Text>
        <Text style={styles.headerSubtitle}>Main Campus Canteen</Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* Queue Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>Queue Status</Text>
            <View style={[styles.statusBadge, { backgroundColor: queueData.isActive ? '#00D084' : '#6B7280' }]}>
              <Text style={styles.statusBadgeText}>
                {queueData.isActive ? 'In Queue' : 'Available'}
              </Text>
            </View>
          </View>

          {queueData.isActive ? (
            <View style={styles.queueInfo}>
              <View style={styles.queueMetric}>
                <Users size={32} color="#FF6B35" />
                <Text style={styles.metricNumber}>#{Math.ceil(queueData.position)}</Text>
                <Text style={styles.metricLabel}>Your Position</Text>
              </View>
              
              <View style={styles.queueMetric}>
                <Clock size={32} color="#2E5BFF" />
                <Text style={styles.metricNumber}>{Math.ceil(queueData.estimatedWait)}m</Text>
                <Text style={styles.metricLabel}>Estimated Wait</Text>
              </View>
            </View>
          ) : (
            <View style={styles.emptyQueue}>
              <CheckCircle size={48} color="#00D084" />
              <Text style={styles.emptyQueueText}>Ready to join queue</Text>
            </View>
          )}
        </View>

        {/* Live Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Live Stats</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{queueData.totalInQueue}</Text>
              <Text style={styles.statLabel}>Total in Queue</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{Math.ceil(currentlyServing)}</Text>
              <Text style={styles.statLabel}>Now Serving</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>2.5m</Text>
              <Text style={styles.statLabel}>Avg. Wait Time</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Efficiency</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          {!queueData.isActive ? (
            <TouchableOpacity style={styles.primaryButton} onPress={joinQueue}>
              <Users size={24} color="white" />
              <Text style={styles.primaryButtonText}>Join Queue</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={styles.secondaryButton} onPress={leaveQueue}>
                <Text style={styles.secondaryButtonText}>Leave Queue</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.notificationButton}>
                <Bell size={20} color="#FF6B35" />
                <Text style={styles.notificationButtonText}>Enable Notifications</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Recent Activity */}
        <View style={styles.activityContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <CheckCircle size={20} color="#00D084" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Order #1234 completed</Text>
                <Text style={styles.activityTime}>2 minutes ago</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Users size={20} color="#2E5BFF" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>5 people joined queue</Text>
                <Text style={styles.activityTime}>5 minutes ago</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Clock size={20} color="#FF6B35" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Wait time reduced to 2.5m</Text>
                <Text style={styles.activityTime}>8 minutes ago</Text>
              </View>
            </View>
          </View>
        </View>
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
  content: {
    padding: 20,
  },
  statusCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  queueInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  queueMetric: {
    alignItems: 'center',
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginTop: 8,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  emptyQueue: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyQueueText: {
    fontSize: 16,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginTop: 12,
  },
  statsContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    textAlign: 'center',
  },
  actionContainer: {
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderColor: '#EF4444',
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  notificationButton: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#FF6B35',
    borderWidth: 1,
  },
  notificationButtonText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  activityContainer: {
    marginBottom: 24,
  },
  activityList: {
    backgroundColor: isDark ? '#1A1A1A' : 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomColor: isDark ? '#2D2D2D' : '#F3F4F6',
    borderBottomWidth: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: isDark ? '#2D2D2D' : '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: isDark ? 'white' : '#1F2937',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
});