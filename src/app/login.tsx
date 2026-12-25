import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Papan } from '@/components/brand';
import { Button, TextLink } from '@/components/button';
import { Field } from '@/components/field';
import { Sheet } from '@/components/sheet';
import { AppText } from '@/components/text';
import { useApp } from '@/store/app-store';
import { colors, focusRing, layout } from '@/theme';

type Mode = 'login' | 'register';
type Errors = { name?: string; email?: string; password?: string };

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useApp();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [helpOpen, setHelpOpen] = useState(false);
  const [focusedBack, setFocusedBack] = useState(false);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const submit = () => {
    const next: Errors = {};
    if (mode === 'register' && name.trim().length < 2) {
      next.name = 'Nama minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Masukkan email yang valid.';
    }
    if (password.length < 6) {
      next.password = 'Kata sandi minimal 6 karakter.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    login(email, mode === 'register' ? name : undefined);
    goBack();
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setErrors({});
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          role="main"
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            onPress={goBack}
            onFocus={() => setFocusedBack(true)}
            onBlur={() => setFocusedBack(false)}
            style={({ pressed }) => [
              styles.back,
              focusedBack && focusRing,
              pressed && { opacity: 0.7 },
              { cursor: 'pointer' },
            ]}>
            <Ionicons name="chevron-back" size={21} color={colors.ink} />
          </Pressable>

          <Papan variant="hero" style={styles.papan} />

          <View style={styles.heading}>
            <AppText variant="display" style={styles.title}>
              Masuk ke KopdesMart
            </AppText>
            <AppText variant="body" tone="muted" style={styles.lead}>
              Belanja kebutuhan pokok dari koperasi desa. Ambil di koperasi atau antar ke rumah.
            </AppText>
          </View>

          <View style={styles.form}>
            {mode === 'register' ? (
              <Field
                label="Nama"
                value={name}
                onChangeText={(value) => {
                  setName(value);
                  if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
                }}
                placeholder="Nama kamu"
                autoComplete="name"
                error={errors.name}
              />
            ) : null}
            <Field
              label="Email"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
              }}
              placeholder="nama@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
            />
            <Field
              label="Kata sandi"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                if (errors.password) setErrors((current) => ({ ...current, password: undefined }));
              }}
              placeholder="Minimal 6 karakter"
              secure
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              error={errors.password}
            />
            {mode === 'login' ? (
              <View style={styles.forgot}>
                <TextLink label="Lupa kata sandi?" onPress={() => setHelpOpen(true)} />
              </View>
            ) : null}
            <Button
              label={mode === 'login' ? 'Masuk' : 'Buat akun'}
              onPress={submit}
              style={styles.submit}
            />
          </View>

          <View style={styles.links}>
            {mode === 'login' ? (
              <>
                <AppText variant="label" tone="muted">
                  Belum punya akun?
                </AppText>
                <TextLink label="Daftar" onPress={() => switchMode('register')} />
              </>
            ) : (
              <>
                <AppText variant="label" tone="muted">
                  Sudah punya akun?
                </AppText>
                <TextLink label="Masuk" onPress={() => switchMode('login')} />
              </>
            )}
          </View>

          <View style={styles.footer}>
            <AppText variant="caption" tone="muted" style={styles.disclaimer}>
              KopdesMart adalah konsep demo portofolio, bukan aplikasi resmi Kementerian Koperasi.
            </AppText>
            <AppText variant="caption" tone="muted" style={styles.version}>
              v1.0 · Demo
            </AppText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Sheet visible={helpOpen} onClose={() => setHelpOpen(false)} title="Lupa kata sandi">
        <AppText variant="body" tone="muted">
          Ini aplikasi demo, jadi tidak ada email reset. Masuk dengan email apa pun dan kata sandi
          minimal 6 karakter.
        </AppText>
        <Button label="Mengerti" onPress={() => setHelpOpen(false)} />
      </Sheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  fill: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.gutter,
    paddingTop: 8,
    paddingBottom: 16,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  papan: {
    marginTop: 8,
  },
  heading: {
    marginTop: 26,
    gap: 6,
  },
  title: {
    fontSize: 27,
    lineHeight: 33,
  },
  lead: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  form: {
    marginTop: 20,
    gap: 12,
  },
  forgot: {
    alignItems: 'flex-end',
    marginTop: -6,
  },
  submit: {
    marginTop: 6,
    minHeight: 52,
  },
  links: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 30,
    alignItems: 'center',
    gap: 4,
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.faint,
    maxWidth: 290,
  },
  version: {
    fontSize: 10.5,
    color: colors.faint,
  },
});