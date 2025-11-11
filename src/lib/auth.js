import { authAPI } from "./api";

/**
 * Authentication Utility
 * Handles token management and auth state
 */

// Storage keys
const TOKEN_KEY = "token";
const USER_KEY = "user";

/**
 * Save auth token
 */
export const saveToken = (token) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
};

/**
 * Get auth token
 */
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

/**
 * Remove auth token
 */
export const removeToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
};

/**
 * Save user data
 */
export const saveUser = (user) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

/**
 * Get user data
 */
export const getUser = () => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  }
  return null;
};

/**
 * Remove user data
 */
export const removeUser = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(USER_KEY);
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Check if user is admin
 */
export const isAdmin = () => {
  const user = getUser();
  return user?.role === "admin";
};

/**
 * Login user
 */
export const login = async (credentials) => {
  try {
    const response = await authAPI.login(credentials);

    if (response.success) {
      saveToken(response.token);
      saveUser(response.user);
      return { success: true, user: response.user };
    }

    throw new Error(response.message || "Login failed");
  } catch (error) {
    throw error;
  }
};

/**
 * Logout user
 */
export const logout = () => {
  removeToken();
  removeUser();

  // Redirect to home
  if (typeof window !== "undefined") {
    window.location.href = "/";
  }
};

/**
 * Get current user profile
 */
export const getCurrentUser = async () => {
  try {
    if (!isAuthenticated()) {
      return null;
    }

    const response = await authAPI.getProfile();

    if (response.success) {
      saveUser(response.user);
      return response.user;
    }

    return null;
  } catch (error) {
    // Token might be invalid
    logout();
    return null;
  }
};
