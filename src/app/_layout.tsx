import { AuthProvider } from "../context/auth";
import RootNavigator from "./root";

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
