import { Stack } from "expo-router";

export const unstable_settings = {
  initialRouteName: "login",
};

function PublicLayout() {
  return (
    <Stack>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signin" options={{ headerShown: false }} />
    </Stack>
  );
}

export default PublicLayout;
