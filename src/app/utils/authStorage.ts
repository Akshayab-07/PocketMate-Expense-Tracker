// Authentication Storage Utility
// Uses localStorage as primary storage, with fallback to in-memory storage

interface User {
  id: string;
  email: string;
  password: string; // In production, never store plain passwords!
  name: string;
  createdAt: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}

const STORAGE_KEY = "pocketmate-users";
const CURRENT_USER_KEY = "pocketmate-current-user";

// Fallback in-memory storage if localStorage fails
let memoryStorage: { [key: string]: string } = {};

function getStorage() {
  try {
    // Test if localStorage is available
    const test = "__localStorage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return localStorage;
  } catch (e) {
    console.warn("localStorage unavailable, using in-memory storage", e);
    return {
      getItem: (key: string) => memoryStorage[key] || null,
      setItem: (key: string, value: string) => {
        memoryStorage[key] = value;
      },
      removeItem: (key: string) => {
        delete memoryStorage[key];
      },
      clear: () => {
        memoryStorage = {};
      },
    };
  }
}

const storage = getStorage();

// Hash password (simple hash for demo - use bcrypt in production!)
function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

export function registerUser(email: string, password: string, name: string): AuthResponse {
  try {
    const users: User[] = JSON.parse(storage.getItem(STORAGE_KEY) || "[]");

    // Check if user already exists
    if (users.some((u) => u.email === email)) {
      return {
        success: false,
        message: "User with this email already exists",
      };
    }

    // Validate inputs
    if (!email || !password || !name) {
      return {
        success: false,
        message: "All fields are required",
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters",
      };
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password: hashPassword(password), // In production, use bcrypt!
      name,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    storage.setItem(STORAGE_KEY, JSON.stringify(users));

    return {
      success: true,
      message: "User registered successfully",
      user: { ...newUser, password: "" }, // Don't return password
    };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      success: false,
      message: "Registration failed. Please try again.",
    };
  }
}

export function loginUser(email: string, password: string): AuthResponse {
  try {
    const users: User[] = JSON.parse(storage.getItem(STORAGE_KEY) || "[]");

    const user = users.find((u) => u.email === email);

    if (!user || user.password !== hashPassword(password)) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    // Store current user session
    const userSession = { ...user, password: "" };
    storage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));

    return {
      success: true,
      message: "Logged in successfully",
      user: userSession,
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      message: "Login failed. Please try again.",
    };
  }
}

export function getCurrentUser(): User | null {
  try {
    const userStr = storage.getItem(CURRENT_USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

export function logoutUser(): void {
  try {
    storage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error("Logout error:", error);
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

// Initialize demo user on first load
export function initializeDemoUser(): void {
  try {
    const users: User[] = JSON.parse(storage.getItem(STORAGE_KEY) || "[]");
    
    // Check if demo user exists
    if (!users.some((u) => u.email === "demo@example.com")) {
      const demoUser: User = {
        id: "demo-user-1",
        email: "demo@example.com",
        password: hashPassword("demo123"),
        name: "Demo User",
        createdAt: new Date().toISOString(),
      };
      
      users.push(demoUser);
      storage.setItem(STORAGE_KEY, JSON.stringify(users));
      console.log("Demo user created successfully");
    }
  } catch (error) {
    console.error("Error initializing demo user:", error);
  }
}
