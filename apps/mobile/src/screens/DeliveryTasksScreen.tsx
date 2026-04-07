import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { acceptDeliveryOrder, fetchDeliveryOrders, updateDeliveryStatus } from '../api';
import { useAuth } from '../auth';

export function DeliveryTasksScreen() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState<Array<{ id: string; status: string; total: number }>>([]);

  async function refresh() {
    if (!session?.token) {
      return;
    }

    const orders = await fetchDeliveryOrders(session.token);
    setTasks(orders);
  }

  useEffect(() => {
    refresh().catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load delivery tasks'));
  }, [session?.token]);

  async function handleAction(orderId: string, status: string) {
    if (!session?.token) {
      return;
    }

    if (status === 'ready') {
      await acceptDeliveryOrder(orderId, session.token);
      Alert.alert('Accepted', 'Delivery task assigned to you');
    } else {
      await updateDeliveryStatus(orderId, status === 'picked' ? 'delivered' : 'picked', session.token);
    }

    await refresh();
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.id}>{item.id}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Text style={styles.route}>₹{item.total} delivery</Text>
            <Pressable style={styles.button} onPress={() => handleAction(item.id, item.status)}>
              <Text style={styles.buttonText}>{item.status === 'ready' ? 'Accept Task' : 'Mark Next Step'}</Text>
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
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  id: { color: '#fff', fontSize: 18, fontWeight: '700' },
  status: { color: '#aeb3ba', marginTop: 6 },
  route: { color: '#ffb36b', marginTop: 8, fontWeight: '600' },
  button: { marginTop: 12, paddingVertical: 12, borderRadius: 16, alignItems: 'center', backgroundColor: '#ff6a3d' },
  buttonText: { color: '#fff', fontWeight: '800' }
});