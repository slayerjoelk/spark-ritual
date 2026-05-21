import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0B0F19" } }}>
      <Stack.Screen name="index" options={{ title: "SparkRitual" }} />
      <Stack.Screen name="auth" options={{ title: "Sign In" }} />
      <Stack.Screen name="settings" options={{ title: "Settings" }} />
      <Stack.Screen name="paywall" options={{ title: "Premium", presentation: "modal" }} />
    </Stack>
  );
}
