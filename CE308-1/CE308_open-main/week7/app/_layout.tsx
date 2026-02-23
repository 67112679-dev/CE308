import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* ซ่อน Header สำหรับกลุ่มหน้า Tabs */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* แสดง Header สำหรับหน้า Details */}
      <Stack.Screen name="details" options={{ title: 'Product Details', headerTintColor: '#fff', headerStyle: { backgroundColor: '#f4511e' } }} />
    </Stack>
  );
}