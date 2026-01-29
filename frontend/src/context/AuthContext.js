import React, { createContext, useReducer, useCallback } from 'react';
import { authService } from '../services/authService';
import {
  storeUserData,
  getUserData,
  removeUserData,
} from '../utils/storage';

export const AuthContext = createContext();

const initialState = {
  isSignedIn: false,
  isLoading: true,
  user: null,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SIGN_IN':
      return {
        ...state,
        isSignedIn: true,
        user: action.payload,
        error: null,
        isLoading: false,
      };
    case 'SIGN_UP':
      return {
        ...state,
        isSignedIn: true,
        user: action.payload,
        error: null,
        isLoading: false,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignedIn: false,
        user: null,
        error: null,
        isLoading: false,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'RESTORE_TOKEN':
      return {
        ...state,
        isSignedIn: !!action.payload,
        user: action.payload,
        isLoading: false,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const restoreToken = useCallback(async () => {
    try {
      const user = await getUserData();
      if (user) {
        dispatch({ type: 'RESTORE_TOKEN', payload: user });
      } else {
        dispatch({ type: 'RESTORE_TOKEN', payload: null });
      }
    } catch (error) {
      console.error('Error restoring token:', error);
      dispatch({ type: 'RESTORE_TOKEN', payload: null });
    }
  }, []);

  React.useEffect(() => {
    restoreToken();
  }, [restoreToken]);

  const login = useCallback(async (email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.login(email, password);
      await storeUserData(response.user);
      dispatch({ type: 'SIGN_IN', payload: response.user });
    } catch (error) {
      const errorMessage = error.message || 'Login failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  const signup = useCallback(async (username, email, password) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.signup(username, email, password);
      await storeUserData(response.user);
      dispatch({ type: 'SIGN_UP', payload: response.user });
    } catch (error) {
      const errorMessage = error.message || 'Signup failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      await authService.logout();
      await removeUserData();
      dispatch({ type: 'SIGN_OUT' });
    } catch (error) {
      console.error('Logout error:', error);
      // Still sign out locally even if server request fails
      await removeUserData();
      dispatch({ type: 'SIGN_OUT' });
    }
  }, []);

  const value = {
    state,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
