import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../auth';
import { sendOtp, verifyOtp } from '../api';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const roles = ['customer', 'seller', 'delivery', 'admin'] as const;

export function LoginScreen({ navigation }: Props) {
  const { setSession } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState<(typeof roles)[number]>('customer');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [devOtp, setDevOtp] = useState('');

  async function handleSendOtp() {
    try {
      setLoading(true);
      const response = await sendOtp(phone);
      setDevOtp(response.otp);
      setStep('otp');
    } catch (error) {
      Alert.alert('OTP error', error instanceof Error ? error.message : 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp() {
    try {
      setLoading(true);
      const session = await verifyOtp(phone, otp || devOtp, role);
      setSession(session);

      const nextRoute = session.user.role === 'seller' ? 'SellerDashboard' : session.user.role === 'delivery' ? 'DeliveryDashboard' : session.user.role === 'admin' ? 'AdminDashboard' : 'Home';

      navigation.reset({ index: 0, routes: [{ name: nextRoute }] });
    } catch (error) {
      Alert.alert('Login error', error instanceof Error ? error.message : 'Verification failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Swiggy-like access</Text>
        <Text style={styles.title}>Sign in by role and jump into the right dashboard.</Text>
        <Text style={styles.copy}>Customer, seller, delivery, and admin all share the same OTP flow.</Text>

        <View style={styles.roleRow}>
          {roles.map((item) => (
            <Pressable key={item} onPress={() => setRole(item)} style={[styles.roleChip, role === item && styles.roleChipActive]}>
              <Text style={[styles.roleChipText, role === item && styles.roleChipTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Mobile number"
          placeholderTextColor="#8d8d8d"
          keyboardType="phone-pad"
        />

        {step === 'otp' ? (
          <TextInput
            style={styles.input}
            value={otp}
            onChangeText={setOtp}
            placeholder={devOtp ? `OTP (${devOtp})` : 'Enter OTP'}
            placeholderTextColor="#8d8d8d"
            keyboardType="number-pad"
          />
        ) : null}

        <Pressable style={styles.primaryButton} onPress={step === 'phone' ? handleSendOtp : handleVerifyOtp} disabled={loading}>
          <Text style={styles.primaryButtonText}>{loading ? 'Working...' : step === 'phone' ? 'Send OTP' : 'Verify and Continue'}</Text>
        </Pressable>

        {devOtp ? <Text style={styles.helper}>Dev OTP: {devOtp}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#0f1115'
  },
  card: {
    padding: 22,
    borderRadius: 28,
    backgroundColor: '#171a22',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  kicker: {
    color: '#ffb36b',
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    fontSize: 11,
    marginBottom: 12
  },
  title: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800'
  },
  copy: {
    color: '#b0b6c4',
    marginTop: 12,
    marginBottom: 18,
    lineHeight: 20
  },
  roleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14
  },
  roleChip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#222633'
  },
  roleChipActive: {
    backgroundColor: '#ff6a3d'
  },
  roleChipText: {
    color: '#d1d6df',
    textTransform: 'capitalize',
    fontWeight: '700'
  },
  roleChipTextActive: {
    color: '#fff'
  },
  input: {
    backgroundColor: '#101319',
    color: '#fff',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  primaryButton: {
    paddingVertical: 15,
    borderRadius: 18,
    backgroundColor: '#ff6a3d',
    alignItems: 'center'
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '800'
  },
  helper: {
    marginTop: 10,
    color: '#9db0ff'
  }
});