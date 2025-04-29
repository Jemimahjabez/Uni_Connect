
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@/context/AuthContext";
import { getConversationsByUserId, getUserById } from "@/data/dummyData";

export const ChatList = ({ onSelectChat, selectedConversationId }: { 
  onSelectChat: (conversationId: string) => void;
  selectedConversationId?: string;
}) => {
  const { currentUser } = useAuth();
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      setLoading(true);
      
      // Get conversations for the current user
      const userConversations = getConversationsByUserId(currentUser.id);
      
      // Enhance conversations with other user details and latest message
      const enhancedConversations = userConversations.map(conversation => {
        // Get the other participant's user object
        const otherUserId = conversation.participants.find(id => id !== currentUser.id);
        const otherUser = otherUserId ? getUserById(otherUserId) : null;
        
        // Get the latest message
        const latestMessage = conversation.messages.length > 0
          ? conversation.messages[conversation.messages.length - 1]
          : null;
        
        return {
          ...conversation,
          otherUser,
          latestMessage
        };
      });
      
      // Sort by latest message timestamp
      enhancedConversations.sort((a, b) => {
        const aTime = a.latestMessage ? new Date(a.latestMessage.createdAt).getTime() : 0;
        const bTime = b.latestMessage ? new Date(b.latestMessage.createdAt).getTime() : 0;
        return bTime - aTime;
      });
      
      setConversations(enhancedConversations);
      setLoading(false);
    }
  }, [currentUser]);

  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-muted animate-pulse h-16 rounded-md"></div>
        ))}
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No conversations yet</p>
        <p className="text-sm text-muted-foreground mt-2">
          Start a conversation by clicking on "Chat" on a post
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {conversations.map(conversation => {
        const isActive = selectedConversationId === conversation.id;
        return (
          <button
            key={conversation.id}
            className={`w-full p-3 flex items-center gap-3 rounded-md text-left transition-colors ${
              isActive ? "bg-sidebar-accent" : "hover:bg-sidebar-accent"
            }`}
            onClick={() => onSelectChat(conversation.id)}
          >
            <div className="shrink-0">
              <div className="w-10 h-10 rounded-full overflow-hidden border">
                <img
                  src={conversation.otherUser?.profilePicture || "/placeholder.svg"}
                  alt={conversation.otherUser?.fullName || "User"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <p className="font-medium truncate">
                  {conversation.otherUser?.fullName || "Unknown User"}
                </p>
                {conversation.latestMessage && (
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(conversation.latestMessage.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                )}
              </div>
              
              <p className="text-sm text-muted-foreground truncate">
                {conversation.latestMessage 
                  ? (conversation.latestMessage.senderId === currentUser?.id ? "You: " : "") + conversation.latestMessage.content
                  : "No messages yet"}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
