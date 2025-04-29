
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { addPost } from "@/data/dummyData";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export const CreatePost = ({ onPostCreated }: { onPostCreated?: () => void }) => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"sell" | "buy" | "exchange">("sell");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState<
    "New" | "Like New" | "Good" | "Fair" | "Poor" | undefined
  >();
  const [image, setImage] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, we would upload the file to a server
      // Here we just set a placeholder
      setImage("/placeholder.svg");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      toast({
        title: "Error",
        description: "You must be logged in to create a post",
        variant: "destructive",
      });
      return;
    }
    
    if (!description.trim()) {
      toast({
        title: "Error",
        description: "Please enter a description",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      addPost({
        userId: currentUser.id,
        description,
        type,
        price: price ? parseFloat(price) : undefined,
        condition,
        image,
      });
      
      // Reset form
      setDescription("");
      setType("sell");
      setPrice("");
      setCondition(undefined);
      setImage(undefined);
      setShowAdvanced(false);
      
      toast({
        title: "Success",
        description: "Post created successfully",
      });
      
      // Notify parent component about the new post
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create post",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="uniconnect-card">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start gap-3">
          <div className="shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border">
              <img
                src={currentUser?.profilePicture || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="flex-1 space-y-3">
            <Textarea
              placeholder={`What are you selling, buying, or exchanging, ${currentUser?.fullName?.split(" ")[0]}?`}
              className="min-h-[80px] resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            
            <div className="flex flex-wrap gap-3">
              <Select
                value={type}
                onValueChange={(value) => setType(value as any)}
              >
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sell">Selling</SelectItem>
                  <SelectItem value="buy">Buying</SelectItem>
                  <SelectItem value="exchange">Exchange</SelectItem>
                </SelectContent>
              </Select>
              
              {showAdvanced && (
                <>
                  {type === "sell" && (
                    <Input
                      type="number"
                      placeholder="Price"
                      className="w-[120px]"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  )}
                  
                  {(type === "sell" || type === "exchange") && (
                    <Select
                      value={condition}
                      onValueChange={(value) => setCondition(value as any)}
                    >
                      <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Like New">Like New</SelectItem>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </>
              )}
              
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                {showAdvanced ? "Less options" : "More options"}
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label
                  htmlFor="imageUpload"
                  className="flex items-center gap-2 cursor-pointer py-1 px-2 rounded-md hover:bg-muted"
                >
                  <span className="text-sm">Add photo</span>
                </label>
                <input
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
                {image && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Image selected
                  </p>
                )}
              </div>
              
              <Button
                type="submit"
                className="bg-uniconnect-primary hover:bg-uniconnect-secondary"
                disabled={isLoading || !description.trim()}
              >
                {isLoading ? "Posting..." : "Post"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
