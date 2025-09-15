import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ListProps } from "./list.model";

function ListView({id}: ListProps) {
  return (
    <SafeAreaView style={styles.container}>
      <Text>List {id}</Text>
    </SafeAreaView>
  );
}

export default ListView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
