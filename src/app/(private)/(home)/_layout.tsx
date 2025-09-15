import { Stack } from "expo-router";

function PrivateLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
          title: "Home"
        }} 
      />
      <Stack.Screen 
        name="[listID]" 
        options={{ 
          title: "List",
          headerBackButtonDisplayMode: "minimal",
          headerTintColor: "black",
        }} 
      />
    </Stack>
  );
}

export default PrivateLayout;
