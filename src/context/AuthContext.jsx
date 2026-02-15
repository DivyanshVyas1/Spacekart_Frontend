/**
 * FILE OVERVIEW
 * -------------
 * React context for authentication.
 *
 * RESPONSIBILITIES:
 * - Store the current user object and `isAuthenticated` flag.
 * - On app load, automatically fetch `/users/profile` to restore login state.
 * - Provide `login`, `register`, and `logout` functions to components.
 * - Expose a `loading` flag so the UI can wait until auth state is known.
 *
 * HOW IT FITS:
 * - Wraps the entire app (see `main.jsx` or router setup).
 * - `useAuth()` hook is a thin wrapper around this context.
 * - `PrivateRoute` relies on `isAuthenticated` and `loading` from here.
 */

import { createContext, useContext, useState, useEffect } from "react";
import {
  registerService,
  loginService,
  getProfileService,
  logoutService,
} from "../services/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getProfileService();

        if (data?.success) {
          setUser(data.user);
          setIsAuthenticated(true);
        } else {
          logout();
        }
      } catch (err) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const register = async (userData) => {
    try {
      const data = await registerService(userData);

      if (data?.success === true) {
        setIsAuthenticated(true);
        setUser(data.user);
      }

      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Registration failed",
      };
    }
  };

  const login = async (userData) => {
    try {
      const data = await loginService(userData);

      if (data?.success === true) {
       setIsAuthenticated(true);
       setUser(data.user);

      }

      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  };

  const logout = async () => {
    try {
      await logoutService();
      setIsAuthenticated(false);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
