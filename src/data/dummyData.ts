
export type User = {
  id: string;
  fullName: string;
  email: string;
  password: string; // In a real app, this would be hashed
  profilePicture: string;
  bio?: string;
  linkedin?: string;
  phone?: string;
  yearOfStudy?: "Freshman" | "Sophomore" | "Junior" | "Senior" | "Graduate";
  graduationYear?: number;
  major?: string;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  id: string;
  userId: string;
  description: string;
  image?: string;
  type: "sell" | "buy" | "exchange";
  price?: number;
  condition?: "New" | "Like New" | "Good" | "Fair" | "Poor";
  likes: string[]; // Array of user IDs who liked the post
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: string;
  userId: string;
  content: string;
  createdAt: string;
};

export type ChatConversation = {
  id: string;
  participants: string[]; // Array of user IDs
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  members: string[]; // Array of user IDs
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
};

// Initial dummy users
export let users: User[] = [
  {
    id: "1",
    fullName: "Annie Mary Joseph",
    email: "annie.joseph@presidencyuniversity.in",
    password: "password123",
    profilePicture: 'https://tse2.mm.bing.net/th?id=OIP.natU4-fH9Ce6OdJ_mKajkwHaHa&pid=Api&P=0&h=180',
    bio: "Computer Science student passionate about web development",
    linkedin: "linkedin.com/in/anniejoseph",
    phone: "123-456-7890",
    yearOfStudy: "Junior",
    graduationYear: 2025,
    major: "Computer Science",
    createdAt: "2025-04-01T00:00:00.000Z",
    updatedAt: "2025-04-01T00:00:00.000Z",
  },
  {
    id: "2",
    fullName: "Khushi Yadav",
    email: "khushi.yadav@presidencyuniversity.in",
    password: "password123",
    profilePicture: 'https://tse3.mm.bing.net/th?id=OIP.-Ndxt_tx0cuhQcXbHu1RiQHaHa&pid=Api&P=0&h=180',
    bio: "Data Science major with a minor in Chemistry",
    linkedin: "linkedin.com/in/khushiyadav",
    phone: "123-456-7891",
    yearOfStudy: "Senior",
    graduationYear: 2024,
    major: "Data Science",
    createdAt: "2025-04-02T00:00:00.000Z",
    updatedAt: "2025-04-02T00:00:00.000Z",
  },
  {
    id: "3",
    fullName: "V. Jemimah",
    email: "v.jemimah@presidencyuniversity.in",
    password: "password123",
    profilePicture: 'https://tse2.mm.bing.net/th?id=OIP.NjTUE6PUyZG_sCVi1-585AHaFj&pid=Api&P=0&h=180',
    bio: "Web Development enthusiast and math lover",
    yearOfStudy: "Sophomore",
    graduationYear: 2026,
    major: "Web Development",
    createdAt: "2025-04-03T00:00:00.000Z",
    updatedAt: "2025-04-03T00:00:00.000Z",
  },
  {
    id: "4",
    fullName: "Archana Nayak",
    email: "archana.nayak@presidencyuniversity.in",
    password: "password123",
    profilePicture: 'https://tse1.mm.bing.net/th?id=OIP.DKjUm3EmwzEIWrIKEtt3WAHaHa&pid=Api&P=0&h=180',
    yearOfStudy: "Freshman",
    graduationYear: 2027,
    major: "Cyber Security",
    createdAt: "2025-04-04T00:00:00.000Z",
    updatedAt: "2025-04-04T00:00:00.000Z",
  },
  {
    id: "5",
    fullName: "Jozach Samual",
    email: "jozach.samual@presidencyuniversity.in",
    password: "password123",
    profilePicture: 'https://tse3.mm.bing.net/th?id=OIP.ANJev6CX2Owaocgkjv8jXAHaJ4&pid=Api&P=0&h=180',
    yearOfStudy: "Graduate",
    graduationYear: 2023,
    major: "Electrical Engineering",
    createdAt: "2025-04-05T00:00:00.000Z",
    updatedAt: "2025-04-05T00:00:00.000Z",
  },
];

// Initial dummy posts
export let posts: Post[] = [
  {
    id: "1",
    userId: "1",
    description: "Selling my Calculus textbook. Great condition, barely used.",
    image: 'https://d20ohkaloyme4g.cloudfront.net/img/document_thumbnails/2a16efaa74591baed4e874a15c2571cd/thumb_1200_1553.png',
    type: "sell",
    price: 50,
    condition: "Like New",
    likes: ["2", "3"],
    comments: [
      {
        id: "1",
        userId: "2",
        content: "Is this still available?",
        createdAt: "2025-04-10T12:00:00.000Z",
      },
      {
        id: "2",
        userId: "3",
        content: "What edition is it?",
        createdAt: "2025-04-10T13:00:00.000Z",
      },
    ],
    createdAt: "2025-04-10T10:00:00.000Z",
    updatedAt: "2025-04-10T10:00:00.000Z",
  },
  {
    id: "2",
    userId: "2",
    description: "Looking for Web Development notes from Ramesh sir's class.",
    type: "buy",
    likes: ["1", "4"],
    comments: [
      {
        id: "3",
        userId: "1",
        content: "I have some notes I can share!",
        createdAt: "2025-04-15T14:00:00.000Z",
      },
    ],
    createdAt: "2025-04-15T10:00:00.000Z",
    updatedAt: "2025-04-15T10:00:00.000Z",
  },
  {
    id: "3",
    userId: "3",
    description: "Would like to exchange my Data Science lab manual for a Chemistry lab manual.",
    image: 'https://codewithcurious.com/wp-content/uploads/2022/10/IMG_3495-768x1048.jpg',
    type: "exchange",
    condition: "Good",
    likes: ["5"],
    comments: [],
    createdAt: "2025-04-20T10:00:00.000Z",
    updatedAt: "2025-04-20T10:00:00.000Z",
  },
  {
    id: "4",
    userId: "4",
    description: "Selling my Cyber Security textbook. Used but in good condition.",
    image: 'https://d20ohkaloyme4g.cloudfront.net/img/document_thumbnails/153c1405773e73b9195735ec590f18b1/thumb_1200_1476.png',
    type: "sell",
    price: 40,
    condition: "Good",
    likes: ["1", "2", "3"],
    comments: [
      {
        id: "4",
        userId: "1",
        content: "Can you do $35?",
        createdAt: "2025-04-25T15:00:00.000Z",
      },
      {
        id: "5",
        userId: "2",
        content: "I'll take it for full price if it's still available!",
        createdAt: "2025-04-25T16:00:00.000Z",
      },
    ],
    createdAt: "2025-04-25T10:00:00.000Z",
    updatedAt: "2025-04-25T10:00:00.000Z",
  },
];

// Initial dummy chat conversations
export let conversations: ChatConversation[] = [
  {
    id: "1",
    participants: ["1", "2"],
    messages: [
      {
        id: "1",
        conversationId: "1",
        senderId: "1",
        content: "Hi Jane, is the textbook still available?",
        createdAt: "2025-04-01T10:00:00.000Z",
      },
      {
        id: "2",
        conversationId: "1",
        senderId: "2",
        content: "Yes it is! When would you like to meet?",
        createdAt: "2025-04-01T10:05:00.000Z",
      },
      {
        id: "3",
        conversationId: "1",
        senderId: "1",
        content: "How about tomorrow at the library?",
        createdAt: "2025-04-01T10:10:00.000Z",
      },
      {
        id: "4",
        conversationId: "1",
        senderId: "2",
        content: "Sounds good! See you there at 3pm?",
        createdAt: "2025-04-01T10:15:00.000Z",
      },
    ],
    createdAt: "2025-04-01T10:00:00.000Z",
    updatedAt: "2025-04-01T10:15:00.000Z",
  },
  {
    id: "2",
    participants: ["1", "3"],
    messages: [
      {
        id: "5",
        conversationId: "2",
        senderId: "3",
        content: "Hey, I saw you have some Web Development notes?",
        createdAt: "2025-04-02T11:00:00.000Z",
      },
      {
        id: "6",
        conversationId: "2",
        senderId: "1",
        content: "Yes, do you want to borrow them?",
        createdAt: "2025-04-02T11:05:00.000Z",
      },
      {
        id: "7",
        conversationId: "2",
        senderId: "3",
        content: "That would be great! Can we meet tomorrow?",
        createdAt: "2025-04-02T11:10:00.000Z",
      },
    ],
    createdAt: "2025-04-02T11:00:00.000Z",
    updatedAt: "2025-04-02T11:10:00.000Z",
  },
];

// Initial dummy groups
export let groups: Group[] = [
  {
    id: "1",
    name: "Computer Science",
    description: "For CS students to discuss and share materials",
    members: ["1", "3", "5"],
  },
  {
    id: "2",
    name: "Data Science",
    description: "For Data Science students to discuss and share materials",
    members: ["2", "4"],
  },
  {
    id: "3",
    name: "Web Development",
    description: "For Web Development students to discuss and share materials",
    members: ["1", "3"],
  },
  {
    id: "4",
    name: "Cyber Security",
    description: "For Cyber Security students to discuss and share materials",
    members: ["4"],
  },
  {
    id: "5",
    name: "Electrical Engineering",
    description: "For Electrical Engineering students to discuss and share materials",
    members: ["5"],
  },
];

// Initial dummy announcements
export let announcements: Announcement[] = [
  {
    id: "1",
    title: "Final Exam Schedule",
    content: "Final exams will be held from May 1st to May 15th. Check your course schedule for details.",
    createdAt: "2025-04-01T00:00:00.000Z",
  },
  {
    id: "2",
    title: "Book Exchange Event",
    content: "Join us for the annual book exchange event at the library on April 15th from 10am to 4pm.",
    createdAt: "2025-04-05T00:00:00.000Z",
  },
  {
    id: "3",
    title: "Study Group Formation",
    content: "Looking for study partners? Join our study group formation session on April 10th in the student center.",
    createdAt: "2025-04-08T00:00:00.000Z",
  },
];

// Helper functions to modify data (simulating database operations)

// User functions
export const addUser = (user: Omit<User, "id" | "createdAt" | "updatedAt">) => {
  const newUser: User = {
    ...user,
    id: (users.length + 1).toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  users = [...users, newUser];
  return newUser;
};

export const updateUser = (id: string, userData: Partial<User>) => {
  users = users.map((user) =>
    user.id === id
      ? { ...user, ...userData, updatedAt: new Date().toISOString() }
      : user
  );
  return users.find((user) => user.id === id);
};

export const getUserById = (id: string) => {
  return users.find((user) => user.id === id);
};

export const getUserByEmail = (email: string) => {
  return users.find((user) => user.email === email);
};

// Post functions
export const addPost = (post: Omit<Post, "id" | "likes" | "comments" | "createdAt" | "updatedAt">) => {
  const newPost: Post = {
    ...post,
    id: (posts.length + 1).toString(),
    likes: [],
    comments: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  posts = [newPost, ...posts]; // Add new post at the beginning
  return newPost;
};

export const updatePost = (id: string, postData: Partial<Post>) => {
  posts = posts.map((post) =>
    post.id === id
      ? { ...post, ...postData, updatedAt: new Date().toISOString() }
      : post
  );
  return posts.find((post) => post.id === id);
};

export const deletePost = (id: string) => {
  posts = posts.filter((post) => post.id !== id);
  return true;
};

export const getPostsByUserId = (userId: string) => {
  return posts.filter((post) => post.userId === userId);
};

export const likePost = (postId: string, userId: string) => {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;

  if (post.likes.includes(userId)) {
    // Unlike if already liked
    post.likes = post.likes.filter((id) => id !== userId);
  } else {
    // Like if not already liked
    post.likes.push(userId);
  }
  
  posts = posts.map((p) => (p.id === postId ? post : p));
  return post;
};

export const addComment = (
  postId: string,
  userId: string,
  content: string
) => {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;

  const newComment: Comment = {
    id: (post.comments.length + 1).toString(),
    userId,
    content,
    createdAt: new Date().toISOString(),
  };

  post.comments.push(newComment);
  posts = posts.map((p) => (p.id === postId ? post : p));
  return newComment;
};

// Chat functions
export const getConversationsByUserId = (userId: string) => {
  return conversations.filter((conv) => conv.participants.includes(userId));
};

export const getConversationByParticipants = (userIds: string[]) => {
  return conversations.find((conv) =>
    userIds.every((id) => conv.participants.includes(id)) &&
    conv.participants.length === userIds.length
  );
};

export const getOrCreateConversation = (participants: string[]) => {
  let conversation = getConversationByParticipants(participants);
  
  if (!conversation) {
    conversation = {
      id: (conversations.length + 1).toString(),
      participants,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    conversations = [...conversations, conversation];
  }
  
  return conversation;
};

export const addMessage = (
  conversationId: string,
  senderId: string,
  content: string
) => {
  const conversation = conversations.find((c) => c.id === conversationId);
  if (!conversation) return null;

  const newMessage: ChatMessage = {
    id: (conversation.messages.length + 1).toString(),
    conversationId,
    senderId,
    content,
    createdAt: new Date().toISOString(),
  };

  conversation.messages.push(newMessage);
  conversation.updatedAt = new Date().toISOString();
  
  conversations = conversations.map((c) =>
    c.id === conversationId ? conversation : c
  );
  
  return newMessage;
};

// Get most active sellers (users with the most sell posts)
export const getMostActiveSellers = (limit: number = 5) => {
  const sellPostCounts = users.map((user) => {
    const sellPosts = posts.filter(
      (post) => post.userId === user.id && post.type === "sell"
    );
    return { user, count: sellPosts.length };
  });

  return sellPostCounts
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((item) => item.user);
};
