import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchAdminRestaurants, fetchAdminUsers } from '../api';
import { useAuth } from '../auth';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminDashboard'>;

const stats = [
  { label: 'Users', value: '1.2K' },
  { label: 'Orders Today', value: '384' },
  { label: 'Revenue', value: '₹1.8L' },
  { label: 'Sellers Pending', value: '12' }
];

export function AdminDashboardScreen({ navigation }: Props) {
  const { session } = useAuth();
  const [userCount, setUserCount] = useState(0);
  const [restaurantCount, setRestaurantCount] = useState(0);

  useEffect(() => {
    if (!session?.token) {
      return;
    }

    Promise.all([fetchAdminUsers(session.token), fetchAdminRestaurants(session.token)])
      .then(([users, restaurants]) => {
        setUserCount(users.length);
        setRestaurantCount(restaurants.length);
      })
      .catch((error) => Alert.alert('Load failed', error instanceof Error ? error.message : 'Failed to load admin data'));
  }, [session?.token]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Platform Control</Text>
        <Text style={styles.title}>Monitor the marketplace, commissions, and approvals.</Text>
        <Text style={styles.subcopy}>API-backed platform view for the admin role.</Text>
      </View>

      <View style={styles.grid}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.card}>
            <Text style={styles.cardLabel}>{stat.label}</Text>
            <Text style={styles.cardValue}>{stat.value}</Text>
          </View>
        ))}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Users API</Text>
          <Text style={styles.cardValue}>{userCount}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Restaurants API</Text>
          <Text style={styles.cardValue}>{restaurantCount}</Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={() => navigation.navigate('AdminControl')}>
        <Text style={styles.buttonText}>Open Controls</Text>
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
  subcopy: { color: '#aeb3ba', marginTop: 10, lineHeight: 20 },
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