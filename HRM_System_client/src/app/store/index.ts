import { create } from 'zustand';

interface User {
  id: string;
  username: string;
  role: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isChecking: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isChecking: true,
  login: async (username: string, password: string) => {
    // Simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple mock authentication
    if ((username === 'admin' || username === 'manager' || username === 'employee') && password === 'password') {
      const user = {
        id: Math.random().toString(36).substring(7),
        username,
        role: username,
        email: `${username}@company.com`
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isChecking: false });
      return true;
    } 
    
    set({ isChecking: false });
    return false;
  },
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, isChecking: false });
  },
  checkAuthStatus: async () => {
    set({ isChecking: true });
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        set({ user, isAuthenticated: true, isChecking: false });
      } catch {
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false, isChecking: false });
      }
    } else {
      set({ user: null, isAuthenticated: false, isChecking: false });
    }
  }
}));

export default useAuthStore;
