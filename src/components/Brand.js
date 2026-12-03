import React from 'react';
import { Text, View } from 'react-native';
import { colors } from '../theme';

export default function Brand({ compact = false }) {
  return <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Text style={{ fontSize: compact ? 29 : 38 }}>🍋</Text><View><Text style={{ color: colors.green, fontSize: compact ? 22 : 28, fontWeight: '800', letterSpacing: -0.8 }}>Little Lemon</Text>{!compact && <Text style={{ color: colors.muted, fontSize: 10, letterSpacing: 2.8, fontWeight: '700' }}>CHICAGO · MEDITERRÁNEO</Text>}</View></View>;
}
