import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { fetchMyOrders } from '../api';
import { useAuth } from '../auth';

export function OrdersScreen() {
  const { session } = useAuth();
  const [orders, setOrders] = useState<Array<{ id: string; restaurantId: string; status: string; total: number; paymentStatus: string }>>([]);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetchMyOrders(session.token)
      .then(setOrders)
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load orders'));
  }, [session?.token]);

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.id}>{item.id}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Text style={styles.meta}>Restaurant: {item.restaurantId}</Text>
            <Text style={styles.total}>₹{item.total}</Text>
            <Text style={styles.meta}>Payment: {item.paymentStatus}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212'
  },
  list: {
    padding: 20,
    gap: 12
  },
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  id: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  },
  status: {
    color: '#aeb3ba',
    marginTop: 6
  },
  meta: { color: '#7f8793', marginTop: 6 },
  total: {
    color: '#ffb36b',
    marginTop: 8,
    fontWeight: '600'
  }
});