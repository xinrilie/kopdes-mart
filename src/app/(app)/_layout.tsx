import { Stack } from 'expo-router';

import { colors } from '@/theme';

// Guest-first: tidak ada redirect ke login. Home tampil apa adanya untuk tamu.
export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }}
    />
  );
}