import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileContext, PROFILE_KEY } from '../ProfileContext';
import { colors } from '../theme';

export default function RootLayout() {
  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(PROFILE_KEY)
      .then((value) => { if (value) setProfile(JSON.parse(value)); })
      .catch(() => AsyncStorage.removeItem(PROFILE_KEY))
      .finally(() => setReady(true));
  }, []);
  const saveProfile = async (next) => { await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(next)); setProfile(next); };
  const logout = async () => { await AsyncStorage.removeItem(PROFILE_KEY); setProfile(null); };
  return <ProfileContext.Provider value={{ profile, saveProfile, logout, ready }}>
    {!ready ? <View style={styles.loading}><ActivityIndicator color={colors.green} /></View> : <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream }, animation: 'slide_from_right' }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="home" />
      <Stack.Screen name="profile" options={{ headerShown: true, title: 'Mi perfil', headerBackTitle: 'Atrás', headerTintColor: colors.green, headerStyle: { backgroundColor: colors.cream }, headerShadowVisible: false }} />
    </Stack>}
  </ProfileContext.Provider>;
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream } });
