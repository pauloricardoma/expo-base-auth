import { User, UserCreateDto } from "@/src/types/users";
import { ReactNode } from "react";

export type AuthContextType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  user: User | null;
  login: (email: string) => Promise<void>;
  signIn: (user: UserCreateDto) => Promise<void>;
  signOut: () => Promise<void>;
}

export type AuthProviderProps = {
  children: ReactNode;
}
