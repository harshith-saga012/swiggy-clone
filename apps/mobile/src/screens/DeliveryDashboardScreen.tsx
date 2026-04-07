import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchDeliveryOrders } from '../api';
import { useAuth } from '../auth';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'DeliveryDashboard'>;

const stats = [
  { label: 'Available Tasks', value: '8' },
  { label: 'On Route', value: '3' },
  { label: 'Earnings', value: '₹1,260' },
  { label: 'Rating', value: '4.8' }
];

export function DeliveryDashboardScreen({ navigation }: Props) {
  const { session } = useAuth();
  const [availableOrders, setAvailableOrders] = useState(0);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetchDeliveryOrders(session.token)
      .then((orders) => setAvailableOrders(orders.length))
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load delivery dashboard'));
  }, [session?.token]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Delivery Partner Console</Text>
        <Text style={styles.title}>Pick tasks quickly and keep the live flow moving.</Text>
      </View>

      <View style={styles.grid}>
        {stats.map((item) => (
          <View key={item.label} style={styles.card}>
            <Text style={styles.cardLabel}>{item.label}</Text>
            <Text style={styles.cardValue}>{item.value}</Text>
          </View>
        ))}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>API Tasks</Text>
          <Text style={styles.cardValue}>{availableOrders}</Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={() => navigation.navigate('DeliveryTasks')}>
        <Text style={styles.buttonText}>View Delivery Tasks</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 18, backgroundColor: '#121212' },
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
  title: { color: '#fff', fontSize: 28, lineHeight: 34, fontWeight: '700' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between'
  },
  card: {
    width: '48%',
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#212126',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  cardLabel: { color: '#aeb3ba' },
  cardValue: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 8 },
  button: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: '#ff6a3d'
  },
  buttonText: { color: '#fff', fontWeight: '700' }
});