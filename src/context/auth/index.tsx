import { STORAGE_KEYS } from "@/src/config/storage.constants";
import { useAsyncStorage } from "@/src/hook/useAsyncStorage";
import { UserService } from "@/src/service/user.service";
import { User, UserCreateDto } from "@/src/types/users";
import { createContext, use, useCallback, useEffect, useMemo, useState } from "react";
import { AuthContextType, AuthProviderProps } from "./auth.model";

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: false,
  error: null,
  user: null,
  login: () => Promise.resolve(),
  signIn: () => Promise.resolve(),
  signOut: () => Promise.resolve(),
})

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { getItem, setItem, removeItem } = useAsyncStorage();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string) => {
    setIsLoading(true);
    try {
      const user = await UserService.getUserByEmail(email);
      console.log('user', user);
      if (user) {
        setUser(user);
        setIsAuthenticated(true);
        setItem(STORAGE_KEYS.EMAIL, email);
      }
    } catch (error) {
      console.error(error);
      setError(error as string);
    } finally {
      setIsLoading(false);
    }
  }, [setItem]);

  const signIn = useCallback(async (user: UserCreateDto) => {
    setIsLoading(true);
    try {
      const newUser = await UserService.createUser(user);
      if (newUser) {
      setUser(newUser);
        setIsAuthenticated(true);
        setItem(STORAGE_KEYS.EMAIL, newUser?.email);
      }
    } catch (error) {
      console.error(error);
      setError(error as string);
    } finally {
      setIsLoading(false);
    }
  }, [setItem]);

  const signOut = useCallback(async () => {
    setIsAuthenticated(false);
    setUser(null);
    removeItem(STORAGE_KEYS.EMAIL);
  }, [removeItem]);

  useEffect(() => {
    const getLoggedUser = async () => {
      setIsLoading(true);
      try {
        const savedEmail = await getItem<string>(STORAGE_KEYS.EMAIL);
        if (savedEmail) {
          const existUser = await UserService.getUserByEmail(savedEmail);
          if (existUser) {
            setUser(existUser);
            setIsAuthenticated(true);
          }
        }
      } catch (error) {
        console.error(error);
        setError(error as string);
      } finally {
        setIsLoading(false);
      }
    };

    getLoggedUser();
  }, [getItem, removeItem]);

  const value = useMemo(() => {
    return {
      isAuthenticated,
      isLoading,
      user,
      error,
      login,
      signIn,
      signOut,
    } as AuthContextType;
  }, [isAuthenticated, isLoading, user, error, login, signIn, signOut]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = use(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
