import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Header } from '@/components/header';
import { Screen } from '@/components/layout';
import { EmptyState } from '@/components/states';
import { AppText } from '@/components/text';
import { useApp } from '@/store/app-store';
import { space } from '@/theme';

export default function AddressScreen() {
  const router = useRouter();
  const { user, setAddress } = useApp();
  const [value, setValue] = useState(user?.address ?? '');
  const [error, setError] = useState<string | undefined>();

  if (!user) {
    return (
      <Screen>
        <Header title="Alamat" />
        <View style={styles.stateBox}>
          <EmptyState
            title="Masuk dulu"
            body="Alamat pengantaran tersimpan di akunmu. Masuk atau daftar dulu, ya."
            actionLabel="Masuk"
            onAction={() => router.push('/login')}
          />
        </View>
      </Screen>
    );
  }

  const save = () => {
    if (value.trim().length < 8) {
      setError('Alamat minimal 8 karakter.');
      return;
    }
    setAddress(value.trim());
    if (router.canGoBack()) router.back();
    else router.replace('/profile');
  };

  return (
    <Screen>
      <Header title="Alamat" />
      <AppText variant="body" tone="muted">
        Alamat ini dipakai untuk pengantaran ke rumah. Ambil di koperasi tidak memerlukan alamat.
      </AppText>
      <Field
        label="Alamat pengantaran"
        value={value}
        onChangeText={(next) => {
          setValue(next);
          if (error) setError(undefined);
        }}
        placeholder="Jalan, nomor rumah, RT/RW, desa/kelurahan, kecamatan, kabupaten, kode pos"
        multiline
        error={error}
        autoCapitalize="sentences"
      />
      <Button label="Simpan alamat" onPress={save} style={styles.save} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stateBox: {
    minHeight: 380,
  },
  save: {
    marginTop: space.sm,
  },
});