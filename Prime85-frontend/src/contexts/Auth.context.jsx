import {
  createContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import * as api from '../api';

export const JWT_TOKEN_KEY = 'jwtToken';
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(JWT_TOKEN_KEY));

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
    mutate: refreshUser,
  } = useSWR(token ? 'users/me' : null, api.getById);

  const {
    isMutating: loginLoading,
    error: loginError,
    trigger: doLogin,
  } = useSWRMutation('sessions', api.post);

  const {
    isMutating: registerLoading,
    error: registerError,
    trigger: doRegister,
  } = useSWRMutation('users', api.post);

  const setSession = useCallback((nextToken) => {
    if (nextToken) {
      localStorage.setItem(JWT_TOKEN_KEY, nextToken);
      setToken(nextToken);
    } else {
      localStorage.removeItem(JWT_TOKEN_KEY);
      setToken(null);
    }
  }, []);

  const login = useCallback(
    async (email, password) => {
      try {
        const { token: nextToken } = await doLogin({ email, password });
        setSession(nextToken);
        refreshUser();
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doLogin, setSession, refreshUser],
  );

  const register = useCallback(
    async (data) => {
      try {
        const { token: nextToken } = await doRegister(data);
        setSession(nextToken);
        refreshUser();
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doRegister, setSession, refreshUser],
  );

  const logout = useCallback(() => {
    setSession(null);
  }, [setSession]);

  const loading = loginLoading || userLoading || registerLoading;

  const value = useMemo(
    () => ({
      user,
      token,
      error: loginError || userError || registerError,
      loading,
      ready: !userLoading,            // kept for compatibility
      isAuthed: Boolean(token),       // your existing flag
      isAuthenticated: Boolean(token),// alias for PrivateRoute variants
      login,
      logout,
      register,
      setSession,
      refreshUser,
    }),
    [
      user,
      token,
      loginError,
      userError,
      registerError,
      loading,
      userLoading,
      login,
      logout,
      register,
      setSession,
      refreshUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
