import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import Brand from '../components/Brand';
import { useProfile } from '../ProfileContext';
import { colors, shadow } from '../theme';

const fields = [{ key: 'firstName', label: 'Nombre', placeholder: 'Tu nombre' }, { key: 'lastName', label: 'Apellido', placeholder: 'Tu apellido' }, { key: 'email', label: 'Correo electrónico', placeholder: 'tu@correo.com', keyboardType: 'email-address' }, { key: 'phone', label: 'Teléfono', placeholder: '+1 555 000 0000', keyboardType: 'phone-pad' }];

export default function OnboardingScreen() {
  const router = useRouter();
  const { saveProfile } = useProfile();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const valid = Object.values(form).every((value) => value.trim().length > 0) && /^\S+@\S+\.\S+$/.test(form.email.trim());
  const [error, setError] = useState('');
  const submit = async () => { if (!valid) return; await saveProfile({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim().toLowerCase(), phone: form.phone.trim() }); router.replace('/home'); };
  return <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Brand />
    <View style={styles.intro}><Text style={styles.eyebrow}>BIENVENIDO A LA MESA</Text><Text style={styles.title}>Un sabor especial{ '\n' }empieza contigo.</Text><Text style={styles.subtitle}>Cuéntanos un poco de ti para preparar tu experiencia Little Lemon.</Text></View>
    <View style={styles.form}>{fields.map(({ key, label, placeholder, keyboardType }) => <View key={key} style={styles.field}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} style={styles.input} placeholder={placeholder} placeholderTextColor="#A1A49E" value={form[key]} onChangeText={(value) => { setForm({ ...form, [key]: value }); setError(''); }} keyboardType={keyboardType || 'default'} autoCapitalize={key === 'email' ? 'none' : 'words'} /></View>)}
      {!!error && <Text style={styles.error}>{error}</Text>}
      <Pressable accessibilityRole="button" accessibilityState={{ disabled: !valid }} onPress={submit} disabled={!valid} style={({ pressed }) => [styles.button, !valid && styles.disabled, pressed && valid && { opacity: 0.85 }]}><Text style={styles.buttonText}>Continuar <Text style={{ fontSize: 20 }}>→</Text></Text></Pressable>
      <Text style={styles.privacy}>Tus datos se guardan de forma segura en este dispositivo.</Text>
    </View>
  </ScrollView></KeyboardAvoidingView>;
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.cream }, content: { paddingHorizontal: 24, paddingTop: 46, paddingBottom: 42 }, intro: { marginTop: 42, marginBottom: 25 }, eyebrow: { color: colors.coral, letterSpacing: 1.7, fontSize: 11, fontWeight: '800', marginBottom: 10 }, title: { color: colors.green, fontWeight: '800', fontSize: 32, lineHeight: 38, letterSpacing: -0.8 }, subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 10 }, form: { backgroundColor: colors.white, borderRadius: 22, padding: 20, ...shadow }, field: { marginBottom: 15 }, label: { color: colors.ink, fontWeight: '700', fontSize: 13, marginBottom: 7 }, input: { borderWidth: 1, borderColor: colors.line, backgroundColor: '#FCFBF8', borderRadius: 12, paddingHorizontal: 14, height: 50, fontSize: 15, color: colors.ink }, button: { height: 54, borderRadius: 14, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', marginTop: 6 }, disabled: { backgroundColor: '#B9C1B7' }, buttonText: { color: colors.white, fontWeight: '800', fontSize: 16 }, privacy: { color: colors.muted, textAlign: 'center', fontSize: 11, marginTop: 14 }, error: { color: '#B4382A', fontSize: 12, marginBottom: 8 } });
