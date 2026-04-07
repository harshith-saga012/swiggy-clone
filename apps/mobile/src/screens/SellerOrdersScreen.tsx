import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { fetchSellerOrders, updateSellerOrderStatus } from '../api';
import { useAuth } from '../auth';

export function SellerOrdersScreen() {
  const { session } = useAuth();
  const [restaurantId, setRestaurantId] = useState('');
  const [orders, setOrders] = useState<Array<{ id: string; status: string; total: number; paymentStatus: string }>>([]);

  async function refresh() {
    if (!session?.token) {
      return;
    }

    const restaurants = await fetch('http://localhost:4000/api/seller/restaurants/me', {
      headers: { Authorization: `Bearer ${session.token}` }
    }).then((response) => response.json());

    const firstRestaurantId = restaurants[0]?.id ?? '';
    setRestaurantId(firstRestaurantId);

    if (firstRestaurantId) {
      const nextOrders = await fetchSellerOrders(firstRestaurantId, session.token);
      setOrders(nextOrders);
    }
  }

  useEffect(() => {
    refresh().catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load seller orders'));
  }, [session?.token]);

  async function cycleStatus(orderId: string, currentStatus: string) {
    if (!session?.token) {
      return;
    }

    const nextStatus = currentStatus === 'placed' ? 'accepted' : currentStatus === 'accepted' ? 'preparing' : 'ready';
    await updateSellerOrderStatus(orderId, nextStatus, session.token);
    await refresh();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Restaurant {restaurantId || 'loading...'}</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.id}>{item.id}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Text style={styles.action}>Payment: {item.paymentStatus}</Text>
            <Pressable style={styles.button} onPress={() => cycleStatus(item.id, item.status)}>
              <Text style={styles.buttonText}>Advance Status</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  list: { padding: 20, gap: 12 },
  header: { color: '#fff', fontSize: 20, fontWeight: '800', paddingHorizontal: 20, paddingTop: 20 },
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  id: { color: '#fff', fontSize: 18, fontWeight: '700' },
  status: { color: '#aeb3ba', marginTop: 6 },
  action: { color: '#ffb36b', marginTop: 8, fontWeight: '600' },
  button: { marginTop: 12, paddingVertical: 12, borderRadius: 16, alignItems: 'center', backgroundColor: '#ff6a3d' },
  buttonText: { color: '#fff', fontWeight: '800' }
});