import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { fetchMenu, fetchRestaurants } from '../api';
import { useAuth } from '../auth';

export function RestaurantScreen() {
  const { session } = useAuth();
  const [restaurants, setRestaurants] = useState<Array<{ id: string; name: string; cuisine: string; address: string; commissionRate: number; isApproved: boolean }>>([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null);
  const [menu, setMenu] = useState<Array<{ id: string; name: string; price: number; description: string; isAvailable: boolean }>>([]);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    fetchRestaurants(session.token)
      .then((items) => {
        setRestaurants(items);
        if (items[0]) {
          setSelectedRestaurantId(items[0].id);
        }
      })
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load restaurants'));
  }, [session?.token]);

  useEffect(() => {
    if (!session?.token || !selectedRestaurantId) {
      return;
    }

    fetchMenu(selectedRestaurantId, session.token)
      .then(setMenu)
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load menu'));
  }, [session?.token, selectedRestaurantId]);

  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.headerKicker}>Customer browse</Text>
        <Text style={styles.headerTitle}>Live restaurant catalog</Text>
        <Text style={styles.headerCopy}>Powered by your API and seeded data from Mongo.</Text>
      </View>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable style={[styles.card, selectedRestaurantId === item.id && styles.cardSelected]} onPress={() => setSelectedRestaurantId(item.id)}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.cuisine}</Text>
            <Text style={styles.eta}>{item.address}</Text>
          </Pressable>
        )}
      />

      <View style={styles.menuCard}>
        <Text style={styles.menuTitle}>Menu</Text>
        {menu.map((item) => (
          <View key={item.id} style={styles.menuRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDesc}>{item.description}</Text>
            </View>
            <Text style={styles.menuPrice}>₹{item.price}</Text>
          </View>
        ))}
      </View>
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
  headerCard: {
    margin: 20,
    padding: 18,
    borderRadius: 24,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  headerKicker: { color: '#ffb36b', textTransform: 'uppercase', letterSpacing: 1.4, fontSize: 11 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 8 },
  headerCopy: { color: '#aeb3ba', marginTop: 8, marginBottom: 14 },
  card: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  cardSelected: { borderColor: '#ff6a3d' },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  },
  meta: {
    color: '#aeb3ba',
    marginTop: 6
  },
  eta: {
    color: '#ffb36b',
    marginTop: 8,
    fontWeight: '600'
  },
  menuCard: {
    margin: 20,
    padding: 18,
    borderRadius: 24,
    backgroundColor: '#171a22',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  menuTitle: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 12 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  menuName: { color: '#fff', fontWeight: '700' },
  menuDesc: { color: '#aeb3ba', marginTop: 4, fontSize: 12 },
  menuPrice: { color: '#ffb36b', fontWeight: '800' }
});