import axios from "axios";

const API_BASE = "/api";

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { email: string; name: string; password: string }) =>
    api.post<{ access_token: string; token_type: string }>("/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post<{ access_token: string; token_type: string }>("/auth/login", data),
  me: () =>
    api.get<{ id: number; email: string; name: string; created_at: string }>("/auth/me"),
};

// ── Profile ───────────────────────────────────────────────────────────────────
export const profileApi = {
  onboard: (data: { niche: string; instagram_handle: string }) =>
    api.post("/profile/onboard", data),
  getProfile: () => api.get("/profile/me"),
  updateProfile: (data: { niche?: string; instagram_handle?: string }) =>
    api.put("/profile/update", data),
};

// ── AI ────────────────────────────────────────────────────────────────────────
export const aiApi = {
  analyzeProfile: (data: { instagram_handle: string; niche: string }) =>
    api.post("/ai/analyze-profile", data),
  researchTrends: (data: { niche: string }) =>
    api.post("/ai/research-trends", data),
  generateIdeas: (data: {
    niche: string;
    instagram_handle?: string;
    profile_analysis?: string;
    trends?: string[];
    count?: number;
  }) => api.post("/ai/generate-ideas", data),
};

// ── Ideas ─────────────────────────────────────────────────────────────────────
export const ideasApi = {
  getIdeas: (savedOnly = false) =>
    api.get(`/ideas/?saved_only=${savedOnly}`),
  toggleSave: (id: number, is_saved: boolean) =>
    api.patch(`/ideas/${id}/save`, { is_saved }),
  deleteIdea: (id: number) =>
    api.delete(`/ideas/${id}`),
};
