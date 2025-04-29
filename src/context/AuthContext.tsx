
import { createContext, useState, useEffect, useContext, ReactNode } from "react";
import { User, getUserById, getUserByEmail } from "@/data/dummyData";

type AuthContextType = {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // On mount, check if user is logged in via localStorage
  useEffect(() => {
    const storedUserId = localStorage.getItem("uniconnect_user_id");
    if (storedUserId) {
      const user = getUserById(storedUserId);
      if (user) {
        setCurrentUser(user);
        setIsAuthenticated(true);
      } else {
        // Clear invalid user ID
        localStorage.removeItem("uniconnect_user_id");
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const user = getUserByEmail(email);
    
    if (!user) {
      return { success: false, message: "User not found" };
    }
    
    if (user.password !== password) {
      return { success: false, message: "Invalid password" };
    }
    
    // Set user in state and localStorage
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem("uniconnect_user_id", user.id);
    
    return { success: true, message: "Login successful" };
  };

  const signup = async (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Check if email already exists
    const existingUser = getUserByEmail(userData.email);
    if (existingUser) {
      return { success: false, message: "Email already in use" };
    }
    
    // In a real app, we'd make an API call to create user
    // Here we'll use our helper function from dummyData
    const { addUser } = require("@/data/dummyData");
    const newUser = addUser(userData);
    
    // Set user in state and localStorage
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem("uniconnect_user_id", newUser.id);
    
    return { success: true, message: "Account created successfully" };
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("uniconnect_user_id");
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
