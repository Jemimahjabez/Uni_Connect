
import { useState, useEffect } from "react";
import { Post, posts as allPosts } from "@/data/dummyData";
import { PostItem } from "./PostItem";

interface PostListProps {
  userId?: string; // If provided, only show posts for this user
  refreshTrigger?: number; // A value that changes to trigger a refresh
}

export const PostList = ({ userId, refreshTrigger = 0 }: PostListProps) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    // Simulate API fetch delay
    setTimeout(() => {
      let filteredPosts = [...allPosts];
      
      // If userId is provided, filter posts by that user
      if (userId) {
        filteredPosts = filteredPosts.filter(post => post.userId === userId);
      }
      
      // Sort by newest first
      filteredPosts.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      
      setPosts(filteredPosts);
      setLoading(false);
    }, 500);
  }, [userId, refreshTrigger]);

  const refreshPosts = () => {
    // Re-fetch the posts
    let filteredPosts = [...allPosts];
    
    if (userId) {
      filteredPosts = filteredPosts.filter(post => post.userId === userId);
    }
    
    filteredPosts.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    setPosts(filteredPosts);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="uniconnect-card animate-pulse">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-muted"></div>
              <div className="space-y-2">
                <div className="h-4 w-32 bg-muted rounded"></div>
                <div className="h-3 w-16 bg-muted rounded"></div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-4 w-3/4 bg-muted rounded"></div>
              <div className="h-4 w-full bg-muted rounded"></div>
              <div className="h-4 w-2/3 bg-muted rounded"></div>
            </div>
            <div className="h-40 bg-muted rounded mb-4"></div>
            <div className="flex justify-between">
              <div className="h-8 w-1/4 bg-muted rounded"></div>
              <div className="h-8 w-1/4 bg-muted rounded"></div>
              <div className="h-8 w-1/4 bg-muted rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="uniconnect-card text-center py-8">
        <p className="text-lg font-medium">No posts found</p>
        <p className="text-muted-foreground">
          {userId ? "You haven't created any posts yet." : "No posts to display."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} refreshPosts={refreshPosts} />
      ))}
    </div>
  );
};
