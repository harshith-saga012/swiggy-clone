import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { fetchAdminRestaurants, updateCommission } from '../api';
import { useAuth } from '../auth';

export function AdminControlScreen() {
  const { session } = useAuth();
  const [controls, setControls] = useState<Array<{ id: string; label: string; state: string }>>([]);
  const [newCommission, setNewCommission] = useState('12');

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetchAdminRestaurants(session.token)
      .then((restaurants) => {
        setControls(
          restaurants.slice(0, 3).map((restaurant) => ({
            id: restaurant.id,
            label: restaurant.name,
            state: `${restaurant.commissionRate}% commission`
          }))
        );
      })
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load controls'));
  }, [session?.token]);

  async function applyCommission(restaurantId: string) {
    if (!session?.token) {
      return;
    }

    await updateCommission(restaurantId, Number(newCommission), session.token);
    Alert.alert('Updated', 'Commission rate changed successfully');
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputCard}>
        <Text style={styles.label}>Commission rate</Text>
        <TextInput style={styles.input} value={newCommission} onChangeText={setNewCommission} keyboardType="number-pad" placeholder="12" placeholderTextColor="#8d8d8d" />
      </View>
      <FlatList
        data={controls}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.id}>{item.label}</Text>
            <Text style={styles.state}>{item.state}</Text>
            <Pressable style={styles.button} onPress={() => applyCommission(item.id)}>
              <Text style={styles.buttonText}>Apply Commission</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  inputCard: { margin: 20, padding: 18, borderRadius: 22, backgroundColor: '#1c1c1f', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  label: { color: '#aeb3ba', marginBottom: 8 },
  input: { backgroundColor: '#101319', color: '#fff', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  list: { padding: 20, gap: 12 },
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  id: { color: '#fff', fontSize: 18, fontWeight: '700' },
  state: { color: '#ffb36b', marginTop: 8, fontWeight: '600' },
  button: { marginTop: 12, paddingVertical: 12, borderRadius: 16, alignItems: 'center', backgroundColor: '#ff6a3d' },
  buttonText: { color: '#fff', fontWeight: '800' }
});