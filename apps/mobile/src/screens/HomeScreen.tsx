import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchMyOrders, fetchRestaurants } from '../api';
import { useAuth } from '../auth';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { session, setSession } = useAuth();
  const [restaurantCount, setRestaurantCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    const token = session?.token;

    if (!token) {
      return;
    }

    Promise.all([fetchRestaurants(token), fetchMyOrders(token)])
      .then(([restaurants, orders]) => {
        setRestaurantCount(restaurants.length);
        setOrderCount(orders.length);
      })
      .catch((error) => {
        Alert.alert('Sync error', error instanceof Error ? error.message : 'Failed to load customer dashboard');
      });
  }, [session?.token]);

  const featureCards = [
    { title: 'Restaurants', value: String(restaurantCount), subtitle: 'Live listings from the API.' },
    { title: 'Orders', value: String(orderCount), subtitle: 'Your customer order history.' },
    { title: 'Pay', value: 'COD / Online', subtitle: 'Same backend flow, two payment paths.' },
    { title: 'Roles', value: session?.user.role ?? 'customer', subtitle: 'Logged in as a specific role.' }
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Multi-role food delivery</Text>
        <Text style={styles.title}>Order, dispatch, track, and settle in one branded flow.</Text>
        <Text style={styles.description}>
          You are signed in as {session?.user.role ?? 'customer'}. The dashboard below is powered by the live API.
        </Text>
      </View>

      <View style={styles.grid}>
        {featureCards.map((card) => (
          <View key={card.title} style={styles.card}>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardValue}>{card.value}</Text>
            <Text style={styles.cardText}>{card.subtitle}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('Restaurants')}>
          <Text style={styles.primaryButtonText}>Browse Restaurants</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate('Orders')}>
          <Text style={styles.secondaryButtonText}>View Orders</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate('Tracking')}>
          <Text style={styles.secondaryButtonText}>Track Live Order</Text>
        </Pressable>
      </View>

      <View style={styles.roleSection}>
        <Text style={styles.sectionTitle}>Role Dashboards</Text>
        <View style={styles.roleGrid}>
          <Pressable style={styles.roleCard} onPress={() => navigation.navigate('SellerDashboard')}>
            <Text style={styles.roleTitle}>Seller</Text>
            <Text style={styles.roleText}>Menu, orders, kitchen prep</Text>
          </Pressable>
          <Pressable style={styles.roleCard} onPress={() => navigation.navigate('DeliveryDashboard')}>
            <Text style={styles.roleTitle}>Delivery</Text>
            <Text style={styles.roleText}>Tasks, route, earnings</Text>
          </Pressable>
          <Pressable style={styles.roleCard} onPress={() => navigation.navigate('AdminDashboard')}>
            <Text style={styles.roleTitle}>Admin</Text>
            <Text style={styles.roleText}>Users, commissions, analytics</Text>
          </Pressable>
        </View>
      </View>

      <Pressable
        style={[styles.secondaryButton, styles.logoutButton]}
        onPress={() => {
          setSession(null);
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        }}
      >
        <Text style={styles.secondaryButtonText}>Logout</Text>
      </Pressable>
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
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '700'
  },
  description: {
    marginTop: 12,
    color: '#aeb3ba',
    fontSize: 15,
    lineHeight: 22
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between'
  },
  card: {
    width: '48%',
    minHeight: 110,
    padding: 16,
    borderRadius: 22,
    backgroundColor: '#212126',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8
  },
  cardValue: {
    color: '#ffb36b',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8
  },
  cardText: {
    color: '#aeb3ba',
    fontSize: 14,
    lineHeight: 20
  },
  actions: {
    gap: 12
  },
  roleSection: {
    gap: 12,
    marginTop: 4
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  },
  roleGrid: {
    gap: 12
  },
  roleCard: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  roleTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700'
  },
  roleText: {
    color: '#aeb3ba',
    marginTop: 6
  },
  primaryButton: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: '#ff6a3d'
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700'
  },
  secondaryButton: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: '#1c1c1f',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  secondaryButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  logoutButton: {
    marginTop: 4,
    backgroundColor: '#141820'
  }
});