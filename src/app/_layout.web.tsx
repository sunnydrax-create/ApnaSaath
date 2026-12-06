import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { brand } from '@/components/landing/brand';
import '@/global.css';

void SplashScreen.preventAutoHideAsync().catch(() => {});

export default function WebRootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: brand.ivory },
      }}
    />
  );
}
