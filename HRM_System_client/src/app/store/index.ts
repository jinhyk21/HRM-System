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
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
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
      set({ user, isAuthenticated: true });
      return true;
    }
    
    return false;
  },
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },
  checkAuthStatus: () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      set({ user, isAuthenticated: true });
    }
  }
}));

export default useAuthStore;