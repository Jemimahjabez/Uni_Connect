
import { Link } from "react-router-dom";
import { Bell, Home, MessageSquare, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "./ThemeProvider";

export const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [notifications] = useState(3); // For demo purposes

  return (
    <nav className="uniconnect-navbar w-full flex justify-between items-center">
      <div className="flex items-center space-x-6">
        <Link to="/" className="text-2xl font-bold text-uniconnect-primary">
          UniConnect
        </Link>
      </div>
      
      <div className="flex items-center space-x-4">
        <Link to="/" className="p-2 hover:bg-accent rounded-full" title="Home">
          <Home size={20} />
        </Link>
        
        <Link to="/dashboard" className="p-2 hover:bg-accent rounded-full" title="Dashboard">
          <User size={20} />
        </Link>
        
        <Link to="/chats" className="p-2 hover:bg-accent rounded-full" title="Chats">
          <MessageSquare size={20} />
        </Link>
        
        <div className="relative p-2 hover:bg-accent rounded-full cursor-pointer" title="Notifications">
          <Bell size={20} />
          {notifications > 0 && (
            <span className="absolute top-0 right-0 bg-uniconnect-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {notifications}
            </span>
          )}
        </div>
        
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 hover:bg-accent rounded-full"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? '🌞' : '🌙'}
        </button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full overflow-hidden border">
                <img
                  src={currentUser?.profilePicture || "/placeholder.svg"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link to="/dashboard" className="flex items-center space-x-2">
                <User size={16} />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout} className="flex items-center space-x-2 text-red-500">
              <LogOut size={16} />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};
