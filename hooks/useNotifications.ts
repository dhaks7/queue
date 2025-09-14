import { useState, useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const useNotifications = () => {
  const [expoPushToken, setExpoPushToken] = useState<string>('');

  useEffect(() => {
    registerForPushNotificationsAsync().then(token => {
      if (token) {
        setExpoPushToken(token);
      }
    });
  }, []);

  const registerForPushNotificationsAsync = async () => {
    let token;

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })).data;
    } else {
      alert('Must use physical device for Push Notifications');
    }

    return token;
  };

  const sendOrderNotification = async (message: string, orderToken: number) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `Order #${orderToken}`,
        body: message,
        data: { orderToken },
      },
      trigger: { seconds: 1 },
    });
  };

  const sendPaymentNotification = async (orderToken: number, amount: number) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Payment Successful!',
        body: `Your payment of ₹${amount} for order #${orderToken} has been processed successfully.`,
        data: { orderToken, amount },
      },
      trigger: { seconds: 1 },
    });
  };

  return {
    expoPushToken,
    sendOrderNotification,
    sendPaymentNotification
  };
};