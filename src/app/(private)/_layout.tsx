import { Tabs } from "expo-router";

export const unstable_settings = {
  initialRouteName: "(home)",
};

function PrivateLayout() {
  return (
    <Tabs>
      <Tabs.Screen 
        name="(home)" 
        options={{ 
          headerShown: false,
          title: "Home"
        }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{ 
          headerShown: false,
          title: "Profile"
        }} 
      />
    </Tabs>
  );
}

export default PrivateLayout;
