
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { CreatePost } from "@/components/posts/CreatePost";
import { PostList } from "@/components/posts/PostList";

const Home = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePostCreated = () => {
    // Increment the refresh trigger to cause PostList to re-fetch posts
    setRefreshTrigger(prev => prev + 1);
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
            <CreatePost onPostCreated={handlePostCreated} />
            <PostList refreshTrigger={refreshTrigger} />
          </div>
          
          <div className="uniconnect-right-sidebar">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
