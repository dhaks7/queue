import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from 'react-native';
import Modal from 'react-native-modal';
import { OrderItem } from '../types';
import { useNotifications } from '../hooks/useNotifications';

interface CheckoutModalProps {
  isVisible: boolean;
  onClose: () => void;
  cartItems: OrderItem[];
  onPlaceOrder: (orderData: any) => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ 
  isVisible, 
  onClose, 
  cartItems, 
  onPlaceOrder 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    customization: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { sendOrderNotification, sendPaymentNotification } = useNotifications();

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.department) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const tokenNumber = Math.floor(Math.random() * 1000) + 100;
      const orderData = {
        ...formData,
        items: cartItems,
        total,
        paymentId: `pay_${Date.now()}`,
        tokenNumber,
        timestamp: new Date(),
        status: 'Pending'
      };

      // Send notifications
      await sendPaymentNotification(tokenNumber, total);
      await sendOrderNotification(
        'Your order has been placed successfully! You will receive updates as it progresses.',
        tokenNumber
      );

      onPlaceOrder(orderData);
      setOrderPlaced(true);
      
      Alert.alert(
        'Order Placed Successfully!',
        `Your order #${tokenNumber} has been placed and payment confirmed. You'll receive notifications about your order status.`,
        [{ text: 'OK', onPress: () => {
          setOrderPlaced(false);
          onClose();
          setFormData({ name: '', email: '', phone: '', department: '', customization: '' });
        }}]
      );
    } catch (error) {
      console.error('Payment failed:', error);
      Alert.alert('Payment Failed', 'Please try again');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      avoidKeyboard
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Checkout</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Order Summary */}
          <View style={styles.summarySection}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            <View style={styles.summaryList}>
              {cartItems.map((item, index) => (
                <View key={index} style={styles.summaryItem}>
                  <Text style={styles.summaryItemName}>
                    {item.menuItem.name} × {item.quantity}
                  </Text>
                  <Text style={styles.summaryItemPrice}>₹{item.subtotal}</Text>
                </View>
              ))}
              <View style={styles.summaryTotal}>
                <Text style={styles.summaryTotalText}>Total</Text>
                <Text style={styles.summaryTotalPrice}>₹{total}</Text>
              </View>
            </View>
          </View>

          {/* Customer Details Form */}
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Customer Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>👤 Full Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                placeholder="Enter your full name"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>📧 Email *</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                placeholder="Enter your email"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>📱 Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(value) => handleInputChange('phone', value)}
                placeholder="Enter your phone number"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🏫 Department *</Text>
              <TextInput
                style={styles.input}
                value={formData.department}
                onChangeText={(value) => handleInputChange('department', value)}
                placeholder="e.g., Computer Science"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Special Instructions (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.customization}
                onChangeText={(value) => handleInputChange('customization', value)}
                placeholder="Any special requests or dietary preferences..."
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          {/* Payment Info */}
          <View style={styles.paymentSection}>
            <View style={styles.paymentHeader}>
              <Text style={styles.paymentIcon}>💳</Text>
              <Text style={styles.paymentTitle}>Payment Method</Text>
            </View>
            <Text style={styles.paymentSubtext}>
              Online payment only • Secure payment gateway
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isProcessing}
            style={[styles.submitButton, isProcessing && styles.submitButtonDisabled]}
          >
            <Text style={styles.submitButtonText}>
              {isProcessing ? 'Processing Payment...' : `Pay ₹${total} & Place Order`}
            </Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            By placing your order, you agree to our terms and conditions. 
            A digital receipt will be sent to your email.
          </Text>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#6B7280',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  summarySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  summaryList: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryItemName: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  summaryItemPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  summaryTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  summaryTotalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  summaryTotalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  formSection: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: 'white',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  paymentSection: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E40AF',
  },
  paymentSubtext: {
    fontSize: 14,
    color: '#1D4ED8',
  },
  submitButton: {
    backgroundColor: '#F97316',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default CheckoutModal;