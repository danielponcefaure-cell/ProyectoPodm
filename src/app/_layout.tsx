import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#f3f4f6' }
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="nuevo-equipo" />
        <Stack.Screen name="evaluar-equipo" />
        <Stack.Screen name="reportes" />
      </Stack>
    </>
  );
}
