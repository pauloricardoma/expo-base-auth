import { useAuth } from "@/src/context/auth";
import { useState } from "react";

export const useSignin = () => {
  const {signIn, isLoading} = useAuth();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSignin = () => {
    if (!name || !email) return;
    signIn({name, email});
  }

  const isDisabled = !name || !email || isLoading;

  return {email, name, isLoading, isDisabled, setEmail, setName, handleSignin};
}