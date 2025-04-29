
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { groups, getMostActiveSellers } from "@/data/dummyData";

export const LeftSidebar = () => {
  const { currentUser } = useAuth();
  const activeSellers = getMostActiveSellers(5);

  return (
    <div className="uniconnect-left-sidebar">
      {/* User Profile Section */}
      <div className="uniconnect-sidebar-card flex flex-col items-center">
        <div className="w-20 h-20 rounded-full overflow-hidden border mb-3">
          <img
            src={currentUser?.profilePicture || "/placeholder.svg"}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-lg font-semibold">{currentUser?.fullName}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {currentUser?.yearOfStudy} - {currentUser?.major}
        </p>
      </div>

      {/* Navigation Links */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-sm mb-3 text-muted-foreground">NAVIGATION</h3>
        <ul className="space-y-2">
          <li>
            <Link
              to="/dashboard"
              className="flex items-center py-2 px-3 rounded-md hover:bg-sidebar-accent transition-colors"
            >
              My Posts
            </Link>
          </li>
          <li>
            <Link
              to="/chats"
              className="flex items-center py-2 px-3 rounded-md hover:bg-sidebar-accent transition-colors"
            >
              My Chats
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className="flex items-center py-2 px-3 rounded-md hover:bg-sidebar-accent transition-colors"
            >
              My Materials
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className="flex items-center py-2 px-3 rounded-md hover:bg-sidebar-accent transition-colors"
            >
              My Favorites
            </Link>
          </li>
        </ul>
      </div>

      {/* Groups/Categories */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-sm mb-3 text-muted-foreground">GROUPS</h3>
        <ul className="space-y-2">
          {groups.map((group) => (
            <li key={group.id}>
              <Link
                to={`/group/${group.id}`}
                className="flex items-center py-2 px-3 rounded-md hover:bg-sidebar-accent transition-colors"
              >
                {group.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Top Sellers */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-sm mb-3 text-muted-foreground">TOP SELLERS</h3>
        <ul className="space-y-3">
          {activeSellers.map((seller) => (
            <li key={seller.id} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden border">
                <img
                  src={seller.profilePicture}
                  alt={seller.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm">{seller.fullName}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
