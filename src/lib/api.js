import axios from "axios";

/**
 * API Client
 * Centralized API communication layer
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => apiClient.post("/auth/login", credentials),
  register: (userData) => apiClient.post("/auth/register", userData),
  getProfile: () => apiClient.get("/auth/me"),
  updateProfile: (data) => apiClient.put("/auth/profile", data),
  changePassword: (data) => apiClient.put("/auth/change-password", data),
};

// Posts API
export const postsAPI = {
  getAll: (params) => apiClient.get("/posts", { params }),
  getBySlug: (slug) => apiClient.get(`/posts/${slug}`),
  getFeatured: (limit) =>
    apiClient.get("/posts/featured", { params: { limit } }),
  getTrending: (params) => apiClient.get("/posts/trending", { params }),
  create: (data) => apiClient.post("/posts", data),
  update: (id, data) => apiClient.put(`/posts/${id}`, data),
  delete: (id) => apiClient.delete(`/posts/${id}`),
  autosave: (id, data) => apiClient.post(`/posts/${id}/autosave`, data),
};

// Categories API
export const categoriesAPI = {
  getAll: (params) => apiClient.get("/categories", { params }),
  getBySlug: (slug) => apiClient.get(`/categories/${slug}`),
  getPostsByCategory: (slug, params) =>
    apiClient.get(`/categories/${slug}/posts`, { params }),
  create: (data) => apiClient.post("/categories", data),
  update: (id, data) => apiClient.put(`/categories/${id}`, data),
  delete: (id) => apiClient.delete(`/categories/${id}`),
};

// Tags API
export const tagsAPI = {
  getAll: (params) => apiClient.get("/tags", { params }),
  getPopular: (limit) => apiClient.get("/tags/popular", { params: { limit } }),
  getPostsByTag: (slug, params) =>
    apiClient.get(`/tags/${slug}/posts`, { params }),
  create: (data) => apiClient.post("/tags", data),
  createBulk: (tags) => apiClient.post("/tags/bulk", { tags }),
  update: (id, data) => apiClient.put(`/tags/${id}`, data),
  delete: (id) => apiClient.delete(`/tags/${id}`),
};

// Analytics API
export const analyticsAPI = {
  getDashboard: () => apiClient.get("/analytics/dashboard"),
  getPostAnalytics: (id, params) =>
    apiClient.get(`/analytics/posts/${id}`, { params }),
  getViewsAnalytics: (params) => apiClient.get("/analytics/views", { params }),
  getCategoryPerformance: () => apiClient.get("/analytics/categories"),
  getTrending: (params) => apiClient.get("/analytics/trending", { params }),
};

// Search API
export const searchAPI = {
  global: (query, params) =>
    apiClient.get("/search", { params: { q: query, ...params } }),
  posts: (query, params) =>
    apiClient.get("/search/posts", { params: { q: query, ...params } }),
  suggestions: (query) =>
    apiClient.get("/search/suggestions", { params: { q: query } }),
  related: (postId, limit) =>
    apiClient.get(`/search/related/${postId}`, { params: { limit } }),
};

export default apiClient;
