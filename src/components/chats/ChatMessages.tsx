
import { useState, useEffect, useRef } from "react";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@/context/AuthContext";
import { 
  getUserById, 
  conversations,
  addMessage,
} from "@/data/dummyData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

export const ChatMessages = ({ conversationId }: { conversationId: string }) => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [conversation, setConversation] = useState<any>(null);
  const [otherUser, setOtherUser] = useState<any>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);

  // Find conversation and other user
  useEffect(() => {
    if (conversationId && currentUser) {
      setLoading(true);
      
      const foundConversation = conversations.find(c => c.id === conversationId);
      
      if (foundConversation) {
        // Get the other participant
        const otherUserId = foundConversation.participants.find(
          (id: string) => id !== currentUser.id
        );
        
        const foundOtherUser = otherUserId ? getUserById(otherUserId) : null;
        
        setConversation(foundConversation);
        setOtherUser(foundOtherUser);
      }
      
      setLoading(false);
    }
  }, [conversationId, currentUser]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation?.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser || !conversationId || !message.trim()) return;
    
    try {
      addMessage(conversationId, currentUser.id, message);
      setMessage("");
      
      // Update the conversation state
      const updatedConversation = conversations.find(c => c.id === conversationId);
      if (updatedConversation) {
        setConversation(updatedConversation);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4 h-[60vh]">
        <div className="h-10 bg-muted rounded-md w-1/3"></div>
        <div className="h-16 bg-muted rounded-md w-2/3"></div>
        <div className="h-16 bg-muted rounded-md w-2/3 ml-auto"></div>
        <div className="h-16 bg-muted rounded-md w-2/3"></div>
      </div>
    );
  }

  if (!conversation || !otherUser) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground">Conversation not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[60vh] border rounded-md overflow-hidden">
      {/* Chat header */}
      <div className="bg-card shadow-sm p-4 border-b flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border">
          <img
            src={otherUser.profilePicture || "/placeholder.svg"}
            alt={otherUser.fullName}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="font-medium">{otherUser.fullName}</p>
          <p className="text-xs text-muted-foreground">
            {otherUser.yearOfStudy} - {otherUser.major}
          </p>
        </div>
      </div>
      
      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversation.messages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No messages yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Start the conversation by sending a message
            </p>
          </div>
        ) : (
          conversation.messages.map((msg: any) => {
            const isCurrentUser = msg.senderId === currentUser?.id;
            return (
              <div
                key={msg.id}
                className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    isCurrentUser
                      ? "bg-uniconnect-primary text-white rounded-br-none"
                      : "bg-muted rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isCurrentUser ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    {formatDistanceToNow(new Date(msg.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messageEndRef}></div>
      </div>
      
      {/* Message input */}
      <div className="p-3 border-t">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1"
          />
          <Button
            type="submit"
            disabled={!message.trim()}
            className="bg-uniconnect-primary hover:bg-uniconnect-secondary"
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};
