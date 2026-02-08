// API Communication Layer
const API_URL = "http://localhost:5000/api";

interface ExpenseData {
  amount: number;
  category: string;
  description: string;
  date?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

// Auth APIs
export const authApi = {
  register: async (email: string, password: string, name: string) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      return await response.json();
    } catch (error) {
      console.error("Register error:", error);
      return { success: false, message: "Network error" };
    }
  },

  login: async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      return await response.json();
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, message: "Network error" };
    }
  },
};

// Expense APIs
export const expenseApi = {
  create: async (userId: string, expense: ExpenseData) => {
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...expense }),
      });
      return await response.json();
    } catch (error) {
      console.error("Create expense error:", error);
      return { success: false, message: "Network error" };
    }
  },

  getAll: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/expenses/${userId}`);
      return await response.json();
    } catch (error) {
      console.error("Get expenses error:", error);
      return { success: false, expenses: [] };
    }
  },

  delete: async (userId: string, expenseId: string) => {
    try {
      const response = await fetch(`${API_URL}/expenses/${userId}/${expenseId}`, {
        method: "DELETE",
      });
      return await response.json();
    } catch (error) {
      console.error("Delete expense error:", error);
      return { success: false };
    }
  },
};

// Budget APIs
export const budgetApi = {
  set: async (userId: string, amount: number) => {
    try {
      const response = await fetch(`${API_URL}/budget`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, amount }),
      });
      return await response.json();
    } catch (error) {
      console.error("Set budget error:", error);
      return { success: false };
    }
  },

  get: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/budget/${userId}`);
      return await response.json();
    } catch (error) {
      console.error("Get budget error:", error);
      return { success: false, budget: 0 };
    }
  },
};

// Streak APIs
export const streakApi = {
  get: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/streak/${userId}`);
      return await response.json();
    } catch (error) {
      console.error("Get streak error:", error);
      return { success: false, streak: { current: 0, best: 0, lastLogin: null } };
    }
  },
};

// Health Score APIs
export const healthScoreApi = {
  calculate: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/health-score/${userId}`);
      return await response.json();
    } catch (error) {
      console.error("Calculate health score error:", error);
      return { success: false, score: 0, factors: [] };
    }
  },
};

// User Data APIs
export const userDataApi = {
  getAll: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/user-data/${userId}`);
      return await response.json();
    } catch (error) {
      console.error("Get user data error:", error);
      return { success: false, expenses: [], budget: 0, streak: { current: 0, best: 0 } };
    }
  },
};
