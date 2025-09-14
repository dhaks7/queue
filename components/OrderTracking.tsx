import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, CircleCheck as CheckCircle } from 'lucide-react-native';

interface OrderTrackingProps {
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served';
  estimatedTime: number;
  tokenNumber: string;
}

export default function OrderTracking({ status, estimatedTime, tokenNumber }: OrderTrackingProps) {
  const steps = [
    { key: 'Pending', label: 'Order Received', icon: Clock },
    { key: 'Preparing', label: 'Preparing', icon: Clock },
    { key: 'Ready', label: 'Ready for Pickup', icon: CheckCircle },
    { key: 'Served', label: 'Order Served', icon: CheckCircle },
  ];

  const getStepStatus = (stepKey: string) => {
    const currentIndex = steps.findIndex(step => step.key === status);
    const stepIndex = steps.findIndex(step => step.key === stepKey);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'upcoming';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Status - {tokenNumber}</Text>
      
      {steps.map((step, index) => {
        const stepStatus = getStepStatus(step.key);
        const IconComponent = step.icon;
        
        return (
          <View key={step.key} style={styles.step}>
            <View style={styles.stepIndicator}>
              <View style={[
                styles.stepIcon,
                stepStatus === 'completed' && styles.stepIconCompleted,
                stepStatus === 'active' && styles.stepIconActive,
              ]}>
                <IconComponent 
                  size={16} 
                  color={
                    stepStatus === 'completed' ? '#FFFFFF' :
                    stepStatus === 'active' ? '#FFFFFF' : '#CCC'
                  } 
                />
              </View>
              {index < steps.length - 1 && (
                <View style={[
                  styles.stepLine,
                  stepStatus === 'completed' && styles.stepLineCompleted
                ]} />
              )}
            </View>
            
            <View style={styles.stepContent}>
              <Text style={[
                styles.stepLabel,
                stepStatus === 'active' && styles.stepLabelActive
              ]}>
                {step.label}
              </Text>
              {stepStatus === 'active' && estimatedTime > 0 && (
                <Text style={styles.estimatedTime}>~{estimatedTime} min</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  step: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepIndicator: {
    alignItems: 'center',
    marginRight: 15,
  },
  stepIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepIconCompleted: {
    backgroundColor: '#27AE60',
  },
  stepIconActive: {
    backgroundColor: '#FF6B35',
  },
  stepLine: {
    width: 2,
    height: 30,
    backgroundColor: '#E0E0E0',
    marginTop: 5,
  },
  stepLineCompleted: {
    backgroundColor: '#27AE60',
  },
  stepContent: {
    flex: 1,
    paddingTop: 8,
  },
  stepLabel: {
    fontSize: 16,
    color: '#666',
  },
  stepLabelActive: {
    color: '#333',
    fontWeight: '600',
  },
  estimatedTime: {
    fontSize: 14,
    color: '#FF6B35',
    marginTop: 2,
  },
});