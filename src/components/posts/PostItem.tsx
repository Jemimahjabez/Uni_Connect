
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Post, User, Comment, likePost, addComment, getUserById } from "@/data/dummyData";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MessageSquare, Heart, MoreVertical } from "lucide-react";

interface PostItemProps {
  post: Post;
  showActions?: boolean;
  onEdit?: (postId: string) => void;
  onDelete?: (postId: string) => void;
  refreshPosts?: () => void;
}

export const PostItem = ({ 
  post, 
  showActions = true, 
  onEdit, 
  onDelete,
  refreshPosts 
}: PostItemProps) => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isPostingComment, setIsPostingComment] = useState(false);

  const author = getUserById(post.userId);

  const formattedDate = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
  });
  
  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  
  const handleLike = () => {
    if (!currentUser) {
      toast({
        title: "Error",
        description: "You must be logged in to like posts",
        variant: "destructive",
      });
      return;
    }
    
    likePost(post.id, currentUser.id);
    if (refreshPosts) refreshPosts();
  };
  
  const handleStartChat = () => {
    if (!currentUser) {
      toast({
        title: "Error",
        description: "You must be logged in to start a chat",
        variant: "destructive",
      });
      return;
    }
    
    navigate(`/chats?with=${post.userId}`);
  };
  
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      toast({
        title: "Error",
        description: "You must be logged in to comment",
        variant: "destructive",
      });
      return;
    }
    
    if (!newComment.trim()) return;
    
    setIsPostingComment(true);
    
    try {
      addComment(post.id, currentUser.id, newComment);
      setNewComment("");
      if (refreshPosts) refreshPosts();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post comment",
        variant: "destructive",
      });
    } finally {
      setIsPostingComment(false);
    }
  };

  // Function to convert type to badge color
  const getTypeBadgeClass = (type: string) => {
    switch (type) {
      case "sell":
        return "bg-green-100 text-green-800";
      case "buy":
        return "bg-blue-100 text-blue-800";
      case "exchange":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="uniconnect-card">
      {/* Post Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${author?.id}`} className="shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border">
              <img 
                src={author?.profilePicture || "/placeholder.svg"} 
                alt={author?.fullName}
                className="w-full h-full object-cover" 
              />
            </div>
          </Link>
          
          <div>
            <Link to={`/profile/${author?.id}`} className="font-medium hover:underline">
              {author?.fullName}
            </Link>
            <p className="text-xs text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
        
        {currentUser?.id === post.userId && onEdit && onDelete && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(post.id)}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete(post.id)}
                className="text-red-500 focus:text-red-500"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      
      {/* Post Type Badge */}
      <div className="mb-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeBadgeClass(post.type)}`}>
          {post.type === "sell" ? "Selling" : post.type === "buy" ? "Buying" : "Exchange"}
        </span>
        {post.type === "sell" && post.price && (
          <span className="ml-2 text-sm font-medium">Rs.{post.price}</span>
        )}
        {post.condition && (
          <span className="ml-2 text-xs text-muted-foreground">
            Condition: {post.condition}
          </span>
        )}
      </div>
      
      {/* Post Content */}
      <div className="mb-4">
        <p className="text-sm mb-3">{post.description}</p>
        {post.image && (
          <div className="rounded-md overflow-hidden">
            <img 
              src={post.image} 
              alt="Post attachment"
              className="w-full object-cover max-h-96" 
            />
          </div>
        )}
      </div>
      
      {/* Post Stats */}
      <div className="flex items-center text-xs text-muted-foreground mb-3">
        <span>{post.likes.length} likes</span>
        <span className="mx-2">•</span>
        <span>{post.comments.length} comments</span>
      </div>
      
      {/* Post Actions */}
      {showActions && (
        <div className="border-t border-b py-1 mb-3 flex">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleLike}
            className={`flex-1 flex items-center justify-center gap-1 ${isLiked ? "text-uniconnect-primary" : ""}`}
          >
            <Heart className="h-4 w-4" />
            <span>Like</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowComments(!showComments)}
            className="flex-1 flex items-center justify-center gap-1"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Comment</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleStartChat}
            className="flex-1 flex items-center justify-center gap-1"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Chat</span>
          </Button>
        </div>
      )}
      
      {/* Comments Section */}
      {showComments && (
        <div className="space-y-4 mt-4">
          {post.comments.map((comment: Comment) => {
            const commenter = getUserById(comment.userId);
            return (
              <div key={comment.id} className="flex gap-2">
                <div className="shrink-0">
                  <div className="w-8 h-8 rounded-full overflow-hidden border">
                    <img 
                      src={commenter?.profilePicture || "/placeholder.svg"}
                      alt={commenter?.fullName}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
                <div className="bg-muted rounded-lg p-2 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-xs">
                      {commenter?.fullName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{comment.content}</p>
                </div>
              </div>
            );
          })}
          
          {/* Add Comment Form */}
          {currentUser && (
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <div className="shrink-0">
                <div className="w-8 h-8 rounded-full overflow-hidden border">
                  <img 
                    src={currentUser.profilePicture}
                    alt={currentUser.fullName}
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <div className="flex-1">
                <Textarea
                  placeholder="Write a comment..."
                  className="min-h-[60px] resize-none text-sm"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="flex justify-end mt-2">
                  <Button 
                    type="submit"
                    size="sm"
                    className="bg-uniconnect-primary hover:bg-uniconnect-secondary"
                    disabled={isPostingComment || !newComment.trim()}
                  >
                    {isPostingComment ? "Posting..." : "Post"}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
