import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = Cookies.get("neuraxine_token") || localStorage.getItem("neuraxine_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("neuraxine_token");
      localStorage.removeItem("neuraxine_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (email: string, password: string) =>
    api.post("/api/auth/login", { email, password }),
  register: (data: { name: string; email: string; password: string; businessName: string }) =>
    api.post("/api/auth/register", data),
  me: () => api.get("/api/auth/me"),
  logout: () => api.post("/api/auth/logout"),
};

export const contactsApi = {
  list: (params?: any) => api.get("/api/contacts", { params }),
  create: (data: any) => api.post("/api/contacts", data),
  update: (id: string, data: any) => api.put(`/api/contacts/${id}`, data),
  delete: (id: string) => api.delete(`/api/contacts/${id}`),
  import: (contacts: any[]) => api.post("/api/contacts/import", { contacts }),
};

export const campaignsApi = {
  list: (params?: any) => api.get("/api/campaigns", { params }),
  create: (data: any) => api.post("/api/campaigns", data),
  launch: (id: string) => api.post(`/api/campaigns/${id}/launch`),
  analytics: (id: string) => api.get(`/api/campaigns/${id}/analytics`),
};

export const analyticsApi = {
  overview: (period?: string) => api.get("/api/analytics/overview", { params: { period } }),
  messages: (days?: number) => api.get("/api/analytics/messages", { params: { days } }),
  leads: () => api.get("/api/analytics/leads"),
  revenue: () => api.get("/api/analytics/revenue"),
};

export const whatsappApi = {
  accounts: () => api.get("/api/whatsapp/accounts"),
  connect: (data: any) => api.post("/api/whatsapp/accounts", data),
  send: (data: any) => api.post("/api/whatsapp/send", data),
};

export const messagesApi = {
  conversations: (params?: any) => api.get("/api/messages/conversations", { params }),
  messages: (conversationId: string, params?: any) =>
    api.get(`/api/messages/conversations/${conversationId}/messages`, { params }),
  send: (conversationId: string, content: string) =>
    api.post(`/api/messages/conversations/${conversationId}/messages`, { content }),
  updateConversation: (id: string, data: any) =>
    api.patch(`/api/messages/conversations/${id}`, data),
};

export const billingApi = {
  plans: () => api.get("/api/billing/plans"),
  subscription: () => api.get("/api/billing/subscription"),
  createCheckout: (planId: string) => api.post("/api/billing/create-checkout", { planId }),
  cancel: () => api.post("/api/billing/cancel"),
};

export default api;
