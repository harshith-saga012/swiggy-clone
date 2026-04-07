import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/auth';
import { LoginScreen } from './src/screens/LoginScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { RestaurantScreen } from './src/screens/RestaurantScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { TrackingScreen } from './src/screens/TrackingScreen';
import { SellerDashboardScreen } from './src/screens/SellerDashboardScreen';
import { SellerOrdersScreen } from './src/screens/SellerOrdersScreen';
import { DeliveryDashboardScreen } from './src/screens/DeliveryDashboardScreen';
import { DeliveryTasksScreen } from './src/screens/DeliveryTasksScreen';
import { AdminDashboardScreen } from './src/screens/AdminDashboardScreen';
import { AdminControlScreen } from './src/screens/AdminControlScreen';
import type { RootStackParamList } from './src/navigation/types';
import { ActivityIndicator, View } from 'react-native';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { session, isHydrated } = useAuth();

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#121212' }}>
        <ActivityIndicator color="#ff6a3d" />
      </View>
    );
  }

  const initialRouteName = session
    ? session.user.role === 'seller'
      ? 'SellerDashboard'
      : session.user.role === 'delivery'
        ? 'DeliveryDashboard'
        : session.user.role === 'admin'
          ? 'AdminDashboard'
          : 'Home'
    : 'Login';

  return (
    <Stack.Navigator
      key={session ? session.user.role : 'guest'}
      screenOptions={{
        headerStyle: { backgroundColor: '#121212' },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#121212' }
      }}
      initialRouteName={initialRouteName}
    >
      {!session ? (
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Sign In' }} />
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Swiggy App' }} />
          <Stack.Screen name="SellerDashboard" component={SellerDashboardScreen} options={{ title: 'Seller' }} />
          <Stack.Screen name="SellerOrders" component={SellerOrdersScreen} options={{ title: 'Seller Orders' }} />
          <Stack.Screen name="DeliveryDashboard" component={DeliveryDashboardScreen} options={{ title: 'Delivery' }} />
          <Stack.Screen name="DeliveryTasks" component={DeliveryTasksScreen} options={{ title: 'Delivery Tasks' }} />
          <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} options={{ title: 'Admin' }} />
          <Stack.Screen name="AdminControl" component={AdminControlScreen} options={{ title: 'Platform Control' }} />
          <Stack.Screen name="Restaurants" component={RestaurantScreen} />
          <Stack.Screen name="Orders" component={OrdersScreen} />
          <Stack.Screen name="Tracking" component={TrackingScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
