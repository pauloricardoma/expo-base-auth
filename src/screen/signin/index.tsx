import { Link } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSignin } from "./useSignin";

function SigninView() {
  const {
    email, 
    name, 
    isLoading,
    isDisabled, 
    setEmail, 
    setName, 
    handleSignin,
  } = useSignin();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Signin</Text>
      <TextInput 
        style={styles.input}
        placeholder="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TextInput 
        style={styles.input}
        placeholder="Name"
        value={name}
        keyboardType="default"
        onChangeText={setName}
      />
      <TouchableOpacity 
        disabled={isDisabled}
        style={[styles.button, isDisabled && styles.buttonDisabled]} 
        onPress={handleSignin}
      >
        {isLoading && (
          <ActivityIndicator size="small" color="white" style={styles.spin} />
        )}
        <Text style={styles.buttonText}>Signin</Text>
      </TouchableOpacity>
      <Link href="/login" style={styles.link}>
        {"You have an account? Login"}
      </Link>
    </SafeAreaView>
  );
}

export default SigninView;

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
