
import { announcements, posts } from "@/data/dummyData";

export const RightSidebar = () => {
  // Get the top 3 posts with the most likes
  const trendingPosts = [...posts]
    .sort((a, b) => b.likes.length - a.likes.length)
    .slice(0, 3);

  const sortedAnnouncements = [...announcements].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="uniconnect-right-sidebar">
      {/* Announcements */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-base mb-3">Announcements</h3>
        <div className="space-y-4">
          {sortedAnnouncements.map((announcement) => (
            <div key={announcement.id} className="border-b pb-3 last:border-b-0 last:pb-0">
              <h4 className="font-medium text-sm">{announcement.title}</h4>
              <p className="text-sm text-muted-foreground">
                {announcement.content}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(announcement.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Posts */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-base mb-3">Trending Materials</h3>
        <div className="space-y-4">
          {trendingPosts.map((post) => (
            <div key={post.id} className="border-b pb-3 last:border-b-0 last:pb-0">
              <p className="text-sm font-medium">
                {post.description.length > 70
                  ? post.description.substring(0, 70) + "..."
                  : post.description}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-muted-foreground">
                  {post.likes.length} likes
                </span>
                <span className="text-xs text-muted-foreground">
                  {post.comments.length} comments
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Campus Events */}
      <div className="uniconnect-sidebar-card">
        <h3 className="font-medium text-base mb-3">Campus Events</h3>
        <div className="space-y-3">
          <div className="border-b pb-3">
            <h4 className="font-medium text-sm">Book Fair</h4>
            <p className="text-xs text-muted-foreground">
              April 15, 2023 - Main Library
            </p>
          </div>
          <div className="border-b pb-3">
            <h4 className="font-medium text-sm">Career Expo</h4>
            <p className="text-xs text-muted-foreground">
              April 22, 2023 - Student Center
            </p>
          </div>
          <div>
            <h4 className="font-medium text-sm">Study Group Formation</h4>
            <p className="text-xs text-muted-foreground">
              April 25, 2023 - Science Building
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
