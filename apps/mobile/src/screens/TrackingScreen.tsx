import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { fetchMyOrders } from '../api';
import { useAuth } from '../auth';

export function TrackingScreen() {
  const { session } = useAuth();
  const [orderStatus, setOrderStatus] = useState('No orders yet');

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetchMyOrders(session.token)
      .then((orders) => setOrderStatus(orders[0]?.status ?? 'No orders yet'))
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load tracking'));
  }, [session?.token]);

  const steps = ['placed', 'accepted', 'preparing', 'ready', 'picked', 'delivered'];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Live Order Tracking</Text>
        <Text style={styles.status}>Current: {orderStatus}</Text>
        {steps.map((step, index) => (
          <View key={step} style={styles.row}>
            <View style={[styles.dot, index < 4 ? styles.dotActive : null]} />
            <Text style={styles.step}>{step}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212'
  },
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12
  },
  status: { color: '#ffb36b', marginBottom: 12, fontWeight: '700' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)'
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#50545b'
  },
  dotActive: {
    backgroundColor: '#ff6a3d'
  },
  step: {
    color: '#e4e7eb',
    fontSize: 15
  }
});