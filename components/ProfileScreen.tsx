import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ProfileScreen: React.FC = () => {
  const profile = {
    name: 'John Doe',
    email: 'john.doe@college.edu',
    studentId: 'ST20/001',
    department: 'Computer Science',
    totalOrders: 47,
    avgRating: 4.8,
    totalSpent: 2340,
    recentOrders: [
      {
        id: '1',
        tokenNumber: 1234,
        total: 160,
        status: 'Served',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: '2',
        tokenNumber: 1235,
        total: 100,
        status: 'Ready',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
      {
        id: '3',
        tokenNumber: 1236,
        total: 180,
        status: 'Preparing',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Served': return { bg: '#D1FAE5', text: '#065F46' };
      case 'Ready': return { bg: '#DBEAFE', text: '#1E40AF' };
      case 'Preparing': return { bg: '#FED7AA', text: '#C2410C' };
      case 'Pending': return { bg: '#FEF3C7', text: '#92400E' };
      default: return { bg: '#F3F4F6', text: '#374151' };
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#10B981', '#059669']}
        style={styles.header}
      >
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
            <Text style={styles.profileId}>Student ID: {profile.studentId}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#2563EB' }]}>{profile.totalOrders}</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#059669' }]}>{profile.avgRating}</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#F97316' }]}>₹{profile.totalSpent}</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.ordersCard}>
          <Text style={styles.ordersTitle}>Recent Orders</Text>
          <View style={styles.ordersList}>
            {profile.recentOrders.map((order) => {
              const statusColors = getStatusColor(order.status);
              return (
                <View key={order.id} style={styles.orderItem}>
                  <View style={styles.orderHeader}>
                    <View style={styles.orderInfo}>
                      <View style={styles.tokenContainer}>
                        <Text style={styles.tokenText}>#{order.tokenNumber}</Text>
                      </View>
                      <View style={styles.orderDetails}>
                        <Text style={styles.orderTitle}>Order #{order.tokenNumber}</Text>
                        <Text style={styles.orderTime}>{formatTime(order.timestamp)}</Text>
                      </View>
                    </View>
                    <View style={styles.orderMeta}>
                      <Text style={styles.orderAmount}>₹{order.total}</Text>
                      <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                        <Text style={[styles.statusText, { color: statusColors.text }]}>
                          {order.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {order.status === 'Preparing' && (
                    <View style={styles.preparingInfo}>
                      <Text style={styles.preparingText}>🕒 Estimated 12 min remaining</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.preferencesCard}>
          <Text style={styles.preferencesTitle}>Preferences</Text>
          <View style={styles.preferencesList}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <View style={styles.preferenceIcon}>
                  <Text style={styles.preferenceIconText}>🔔</Text>
                </View>
                <View style={styles.preferenceDetails}>
                  <Text style={styles.preferenceTitle}>Notifications</Text>
                  <Text style={styles.preferenceSubtitle}>Get notified about order updates</Text>
                </View>
              </View>
              <View style={styles.preferenceToggle}>
                <Text style={styles.toggleText}>ON</Text>
              </View>
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <View style={styles.preferenceIcon}>
                  <Text style={styles.preferenceIconText}>📍</Text>
                </View>
                <View style={styles.preferenceDetails}>
                  <Text style={styles.preferenceTitle}>Location Services</Text>
                  <Text style={styles.preferenceSubtitle}>Help us find your nearest canteen</Text>
                </View>
              </View>
              <View style={styles.preferenceToggle}>
                <Text style={styles.toggleText}>ON</Text>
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 32,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 2,
  },
  profileId: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  ordersCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ordersTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  ordersList: {
    gap: 16,
  },
  orderItem: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tokenContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#FED7AA',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tokenText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#C2410C',
  },
  orderDetails: {
    flex: 1,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  orderMeta: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  preparingInfo: {
    marginTop: 8,
  },
  preparingText: {
    fontSize: 12,
    color: '#F97316',
  },
  preferencesCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  preferencesTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  preferencesList: {
    gap: 16,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
  },
  preferenceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#FED7AA',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  preferenceIconText: {
    fontSize: 20,
  },
  preferenceDetails: {
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  preferenceSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  preferenceToggle: {
    width: 40,
    height: 40,
    backgroundColor: '#F97316',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;