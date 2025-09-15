import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function ProfileView() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Profile</Text>
    </SafeAreaView>
  );
}

export default ProfileView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
