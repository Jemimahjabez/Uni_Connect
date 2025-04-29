
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUser } from "@/data/dummyData";
import { useToast } from "@/components/ui/use-toast";

const EditProfile = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Form state
  const [profilePicture, setProfilePicture] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [phone, setPhone] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState<string>("");
  const [graduationYear, setGraduationYear] = useState<number | undefined>();
  const [major, setMajor] = useState("");
  const [bio, setBio] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Initialize form with current user data
  useEffect(() => {
    if (currentUser) {
      setProfilePicture(currentUser.profilePicture);
      setFullName(currentUser.fullName);
      setEmail(currentUser.email);
      setLinkedin(currentUser.linkedin || "");
      setPhone(currentUser.phone || "");
      setYearOfStudy(currentUser.yearOfStudy || "");
      setGraduationYear(currentUser.graduationYear);
      setMajor(currentUser.major || "");
      setBio(currentUser.bio || "");
    }
  }, [currentUser]);

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, we'd upload to a server
      // For this demo, we're just setting a placeholder
      setProfilePicture("/placeholder.svg");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) return;
    
    setIsLoading(true);
    
    try {
      updateUser(currentUser.id, {
        fullName,
        linkedin,
        phone,
        yearOfStudy: yearOfStudy as any,
        graduationYear,
        major,
        bio,
        profilePicture,
      });
      
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
      
      // Navigate back to dashboard
      navigate("/dashboard");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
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
            <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>
            
            <div className="uniconnect-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Picture */}
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden border mb-4">
                    <img
                      src={profilePicture}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <label 
                    htmlFor="profilePicture"
                    className="cursor-pointer px-4 py-2 bg-muted rounded-md hover:bg-muted/80"
                  >
                    Change Picture
                  </label>
                  <input
                    id="profilePicture"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfilePictureChange}
                  />
                </div>
                
                {/* Basic Info */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="text-sm font-medium">
                      Full Name
                    </label>
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      University Email
                    </label>
                    <Input
                      id="email"
                      value={email}
                      disabled
                      className="bg-muted cursor-not-allowed"
                    />
                    <p className="text-xs text-muted-foreground">
                      Email cannot be changed
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="linkedin" className="text-sm font-medium">
                      LinkedIn Profile
                    </label>
                    <Input
                      id="linkedin"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="linkedin.com/in/username"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="123-456-7890"
                    />
                  </div>
                </div>
                
                {/* Academic Info */}
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <label htmlFor="yearOfStudy" className="text-sm font-medium">
                      Year of Study
                    </label>
                    <Select
                      value={yearOfStudy}
                      onValueChange={setYearOfStudy}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Freshman">Freshman</SelectItem>
                        <SelectItem value="Sophomore">Sophomore</SelectItem>
                        <SelectItem value="Junior">Junior</SelectItem>
                        <SelectItem value="Senior">Senior</SelectItem>
                        <SelectItem value="Graduate">Graduate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="graduationYear" className="text-sm font-medium">
                      Expected Graduation Year
                    </label>
                    <Input
                      id="graduationYear"
                      type="number"
                      value={graduationYear || ""}
                      onChange={(e) => setGraduationYear(parseInt(e.target.value) || undefined)}
                      placeholder="2024"
                      min={2023}
                      max={2030}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="major" className="text-sm font-medium">
                      Major / Course of Study
                    </label>
                    <Input
                      id="major"
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                      placeholder="e.g. Computer Science"
                    />
                  </div>
                </div>
                
                {/* Bio */}
                <div className="space-y-2">
                  <label htmlFor="bio" className="text-sm font-medium">
                    About Me
                  </label>
                  <Textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell others about yourself..."
                    className="min-h-[120px] resize-none"
                  />
                </div>
                
                {/* Submit Buttons */}
                <div className="flex justify-end gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/dashboard")}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-uniconnect-primary hover:bg-uniconnect-secondary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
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

export default EditProfile;
