import { Link } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLogin } from "./useLogin";

function LoginView() {
  const {email, isLoading, isDisabled, setEmail, handleLogin} = useLogin();
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput 
        style={styles.input}
        placeholder="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TouchableOpacity 
        disabled={isDisabled}
        style={[styles.button, isDisabled && styles.buttonDisabled]} 
        onPress={handleLogin}
      >
        {isLoading && (
          <ActivityIndicator size="small" color="white" style={styles.spin} />
        )}
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <Link href="/signin" style={styles.link}>
        {"You don't have an account? Signin"}
      </Link>
    </SafeAreaView>
  );
}

export default LoginView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 30,
  },  
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  button: {
    width: '100%',
    height: 40,
    backgroundColor: 'black',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: 'gray',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  spin: {
    marginRight: 8,
  },
  link: {
    color: 'blue',
    fontSize: 14,
    fontWeight: 'regular',
  },  
});
