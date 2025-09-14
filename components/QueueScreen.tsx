import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QueueScreen: React.FC = () => {
  const [userToken, setUserToken] = useState<number | null>(null);
  const [isInQueue, setIsInQueue] = useState(false);
  const [currentTokenServing, setCurrentTokenServing] = useState(101);
  const [queueStats, setQueueStats] = useState({
    totalInQueue: 24,
    averageWaitTime: 2.5,
    efficiency: 85
  });

  useEffect(() => {
    loadUserToken();
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setQueueStats(prev => ({
        ...prev,
        totalInQueue: Math.max(0, prev.totalInQueue + Math.floor(Math.random() * 3) - 1),
        averageWaitTime: 2 + Math.random() * 3,
        efficiency: 80 + Math.random() * 20
      }));
      
      // Simulate token progression
      if (Math.random() > 0.7) {
        setCurrentTokenServing(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadUserToken = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        setUserToken(parseInt(token));
        setIsInQueue(true);
      }
    } catch (error) {
      console.error('Error loading token:', error);
    }
  };

  const joinQueue = async () => {
    const newToken = Math.floor(Math.random() * 1000) + 200;
    setUserToken(newToken);
    setIsInQueue(true);
    
    try {
      await AsyncStorage.setItem('userToken', newToken.toString());
    } catch (error) {
      console.error('Error saving token:', error);
    }
    
    Alert.alert('Joined Queue!', `Your token number is #${newToken}`);
  };

  const leaveQueue = async () => {
    Alert.alert(
      'Leave Queue',
      'Are you sure you want to leave the queue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            setUserToken(null);
            setIsInQueue(false);
            try {
              await AsyncStorage.removeItem('userToken');
            } catch (error) {
              console.error('Error removing token:', error);
            }
          }
        }
      ]
    );
  };

  const getQueuePosition = () => {
    if (!userToken) return 0;
    return Math.max(0, userToken - currentTokenServing);
  };

  const getEstimatedWaitTime = () => {
    const position = getQueuePosition();
    return Math.ceil(position * queueStats.averageWaitTime);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#F97316', '#DC2626']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Virtual Queue</Text>
        <Text style={styles.headerSubtitle}>Main Campus Canteen</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Queue Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>Queue Status</Text>
            <View style={styles.statusIndicator}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Available</Text>
            </View>
          </View>

          {isInQueue && userToken ? (
            <View style={styles.tokenContainer}>
              <View style={styles.tokenCard}>
                <View style={styles.tokenIcon}>
                  <Text style={styles.checkmark}>✓</Text>
                </View>
                <Text style={styles.tokenNumber}>Token #{userToken}</Text>
                <Text style={styles.tokenSubtext}>Your position in queue</Text>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{getQueuePosition()}</Text>
                  <Text style={styles.statLabel}>People ahead</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{getEstimatedWaitTime()}</Text>
                  <Text style={styles.statLabel}>Minutes wait</Text>
                </View>
              </View>

              <TouchableOpacity onPress={leaveQueue} style={styles.leaveButton}>
                <Text style={styles.leaveButtonText}>Leave Queue</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.joinContainer}>
              <View style={styles.joinCard}>
                <Text style={styles.joinIcon}>🕒</Text>
                <Text style={styles.joinTitle}>Ready to join queue</Text>
                <Text style={styles.joinSubtext}>Get your token and track your order in real-time</Text>
                <TouchableOpacity onPress={joinQueue} style={styles.joinButton}>
                  <Text style={styles.joinButtonText}>👥 Join Queue</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Live Stats */}
        <View style={styles.liveStatsCard}>
          <Text style={styles.liveStatsTitle}>Live Stats</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statItem, { backgroundColor: '#DBEAFE' }]}>
              <Text style={[styles.statValue, { color: '#2563EB' }]}>{queueStats.totalInQueue}</Text>
              <Text style={styles.statDescription}>Total in Queue</Text>
            </View>
            <View style={[styles.statItem, { backgroundColor: '#D1FAE5' }]}>
              <Text style={[styles.statValue, { color: '#059669' }]}>{currentTokenServing}</Text>
              <Text style={styles.statDescription}>Now Serving</Text>
            </View>
            <View style={[styles.statItem, { backgroundColor: '#FEF3C7' }]}>
              <Text style={[styles.statValue, { color: '#D97706' }]}>{queueStats.averageWaitTime.toFixed(1)}m</Text>
              <Text style={styles.statDescription}>Avg Wait Time</Text>
            </View>
            <View style={[styles.statItem, { backgroundColor: '#E9D5FF' }]}>
              <Text style={[styles.statValue, { color: '#7C3AED' }]}>{queueStats.efficiency.toFixed(0)}%</Text>
              <Text style={styles.statDescription}>Efficiency</Text>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            <View style={[styles.activityItem, { backgroundColor: '#D1FAE5' }]}>
              <Text style={styles.activityIcon}>✅</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Token #156 served</Text>
                <Text style={styles.activitySubtext}>Chicken Biryani • 2 min ago</Text>
              </View>
            </View>
            <View style={[styles.activityItem, { backgroundColor: '#DBEAFE' }]}>
              <Text style={styles.activityIcon}>🕒</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Token #157 preparing</Text>
                <Text style={styles.activitySubtext}>Masala Dosa • 5 min ago</Text>
              </View>
            </View>
            <View style={[styles.activityItem, { backgroundColor: '#FED7AA' }]}>
              <Text style={styles.activityIcon}>⚠️</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Token #158 confirmed</Text>
                <Text style={styles.activitySubtext}>Paneer Butter Masala • 8 min ago</Text>
              </View>
            </View>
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
    flex: 1,
    padding: 16,
  },
  statusCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#059669',
  },
  tokenContainer: {
    alignItems: 'center',
  },
  tokenCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  tokenIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkmark: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tokenNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  tokenSubtext: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  leaveButton: {
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: '100%',
  },
  leaveButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  joinContainer: {
    alignItems: 'center',
  },
  joinCard: {
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    width: '100%',
  },
  joinIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  joinTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  joinSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  joinButton: {
    backgroundColor: '#F97316',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  joinButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  liveStatsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  liveStatsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '48%',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    margin: '1%',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  activitySubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
});

export default QueueScreen;