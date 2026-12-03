import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../ProfileContext';
import { colors } from '../theme';

export default function IndexScreen() {
  const { profile, ready } = useProfile();
  const router = useRouter();
  useEffect(() => { if (ready) router.replace(profile ? '/home' : '/onboarding'); }, [profile, ready, router]);
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream }}><ActivityIndicator color={colors.green} /></View>;
}
