
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { PostList } from "@/components/posts/PostList";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { deletePost } from "@/data/dummyData";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);

  const handleEditProfile = () => {
    navigate("/edit-profile");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleEditPost = (postId: string) => {
    // In a real app, we'd navigate to an edit page or show an edit modal
    toast({
      title: "Edit Post",
      description: "Post editing functionality is not implemented in this demo.",
    });
  };

  const handleDeletePost = (postId: string) => {
    setPostToDelete(postId);
  };

  const confirmDeletePost = () => {
    if (postToDelete) {
      deletePost(postToDelete);
      setPostToDelete(null);
      setRefreshTrigger(prev => prev + 1);
      
      toast({
        title: "Success",
        description: "Post deleted successfully",
      });
    }
  };

  return (
    <div>
      <Navbar />
      
      <div className="container mx-auto px-4 py-6">
        <div className="uniconnect-layout">
          <div className="uniconnect-left-sidebar">
            <LeftSidebar />
          </div>
          
          <div className="uniconnect-main-content">
            {/* User Profile Summary */}
            <div className="uniconnect-card mb-6">
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border">
                  <img
                    src={currentUser?.profilePicture || "/placeholder.svg"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <h1 className="text-xl font-bold">{currentUser?.fullName}</h1>
                  <p className="text-muted-foreground">
                    {currentUser?.yearOfStudy} - {currentUser?.major}
                  </p>
                  <p className="text-sm mt-1">{currentUser?.bio}</p>
                </div>
                
                <div className="flex flex-col gap-2">
                  <Button 
                    onClick={handleEditProfile}
                    className="bg-uniconnect-primary hover:bg-uniconnect-secondary"
                  >
                    Edit Profile
                  </Button>
                  <Button onClick={handleLogout} variant="outline" className="text-red-500 hover:bg-red-50 hover:text-red-600">
                    Logout
                  </Button>
                </div>
              </div>
            </div>
            
            <h2 className="text-xl font-semibold mb-4">My Posts</h2>
            <PostList 
              userId={currentUser?.id} 
              refreshTrigger={refreshTrigger}
            />
            
            <AlertDialog open={!!postToDelete} onOpenChange={() => setPostToDelete(null)}>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Post</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this post? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={confirmDeletePost} className="bg-red-500 text-white hover:bg-red-600">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          
          <div className="uniconnect-right-sidebar">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
