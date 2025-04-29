
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { ChatList } from "@/components/chats/ChatList";
import { ChatMessages } from "@/components/chats/ChatMessages";
import { getOrCreateConversation, getUserById } from "@/data/dummyData";

const Chats = () => {
  const { currentUser } = useAuth();
  const [searchParams] = useSearchParams();
  const [selectedConversationId, setSelectedConversationId] = useState<string | undefined>();
  
  // Check for "with" parameter in URL, which indicates a user to start a chat with
  useEffect(() => {
    const withUserId = searchParams.get("with");
    
    if (currentUser && withUserId && withUserId !== currentUser.id) {
      // Check if user exists
      const otherUser = getUserById(withUserId);
      
      if (otherUser) {
        // Get or create conversation between these users
        const conversation = getOrCreateConversation([currentUser.id, withUserId]);
        setSelectedConversationId(conversation.id);
      }
    }
  }, [searchParams, currentUser]);

  return (
    <div>
      <Navbar />
      
      <div className="container mx-auto px-4 py-6">
        <div className="uniconnect-layout">
          <div className="uniconnect-left-sidebar">
            <LeftSidebar />
          </div>
          
          <div className="uniconnect-main-content">
            <h1 className="text-2xl font-bold mb-6">Messages</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Chat list - shown on larger screens, hidden on mobile if conversation selected */}
              <div className={`md:col-span-4 ${selectedConversationId ? "hidden md:block" : ""}`}>
                <div className="uniconnect-card h-full">
                  <ChatList 
                    onSelectChat={(id) => setSelectedConversationId(id)}
                    selectedConversationId={selectedConversationId}
                  />
                </div>
              </div>
              
              {/* Chat messages */}
              <div className={`md:col-span-8 ${selectedConversationId ? "block" : "hidden md:block"}`}>
                {selectedConversationId ? (
                  <ChatMessages conversationId={selectedConversationId} />
                ) : (
                  <div className="h-[60vh] flex items-center justify-center text-center border rounded-md">
                    <div>
                      <p className="font-medium">Select a conversation</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Choose a conversation from the list to start chatting
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="uniconnect-right-sidebar">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chats;
