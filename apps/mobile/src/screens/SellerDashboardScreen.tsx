import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchSellerOrders } from '../api';
import { useAuth } from '../auth';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SellerDashboard'>;

const metrics = [
  { label: 'Incoming Orders', value: '14' },
  { label: 'Kitchen Time', value: '21 min' },
  { label: 'Menu Items', value: '38' },
  { label: 'Approval', value: 'Live' }
];

export function SellerDashboardScreen({ navigation }: Props) {
  const { session } = useAuth();
  const [restaurantId, setRestaurantId] = useState('');
  const [incomingOrders, setIncomingOrders] = useState(0);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetch('http://localhost:4000/api/seller/restaurants/me', {
      headers: { Authorization: `Bearer ${session.token}` }
    })
      .then((response) => response.json())
      .then((restaurants) => {
        const firstRestaurantId = restaurants[0]?.id ?? '';
        setRestaurantId(firstRestaurantId);
        if (firstRestaurantId) {
          return fetchSellerOrders(firstRestaurantId, session.token).then((orders) => setIncomingOrders(orders.length));
        }
        return null;
      })
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load seller dashboard'));
  }, [session?.token]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Restaurant Console</Text>
        <Text style={styles.title}>Manage menu, accept orders, and push kitchens forward.</Text>
        <Text style={styles.subcopy}>Restaurant: {restaurantId || 'Loading from API...'}</Text>
      </View>

      <View style={styles.metrics}>
        {metrics.map((metric) => (
          <View key={metric.label} style={styles.metricCard}>
            <Text style={styles.metricLabel}>{metric.label}</Text>
            <Text style={styles.metricValue}>{metric.value}</Text>
          </View>
        ))}
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>API Orders</Text>
          <Text style={styles.metricValue}>{incomingOrders}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.button} onPress={() => navigation.navigate('SellerOrders')}>
          <Text style={styles.buttonText}>Review Orders</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 18,
    backgroundColor: '#121212'
  },
  hero: {
    padding: 20,
    borderRadius: 28,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  badge: {
    color: '#ffb36b',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    fontSize: 11,
    marginBottom: 12
  },
  title: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700'
  },
  subcopy: { color: '#b0b6c4', marginTop: 10 },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between'
  },
  metricCard: {
    width: '48%',
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#212126',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  metricLabel: {
    color: '#aeb3ba'
  },
  metricValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8
  },
  actions: {
    gap: 12
  },
  button: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: '#ff6a3d'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700'
  }
});