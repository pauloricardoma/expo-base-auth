import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function HomeView() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Home</Text>
      <Link href="/(private)/(home)/1">List 1</Link>
    </SafeAreaView>
  );
}

export default HomeView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 50,
  },
});
