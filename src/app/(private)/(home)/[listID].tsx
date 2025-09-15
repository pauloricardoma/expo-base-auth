import ListView from "@/src/screen/list";
import { useLocalSearchParams } from "expo-router";

function List() {
  const { listID } = useLocalSearchParams();
  console.log('listID', listID);
  
  return <ListView id={Number(listID)} />;
}

export default List;
