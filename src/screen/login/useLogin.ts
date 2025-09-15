import { useAuth } from "@/src/context/auth";
import { useState } from "react";

export const useLogin = () => {
  const {login, isLoading} = useAuth();

  const [email, setEmail] = useState('');

  const handleLogin = () => {
    if (!email) return;
    login(email);
  }

  const isDisabled = !email || isLoading;

  return {email, isLoading, isDisabled, setEmail, handleLogin};
}