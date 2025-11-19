export interface User {
  _id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  _id: string;
  name: string;
  title: string;
  body: string;
  tags?: Tag[];
  code?: Code;
  likes: number;
  dislikes: number;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  tagsName?: string;
}

export interface Code {
  sample?: string;
  language?: string;
}

export interface Comment {
  _id: string;
  postId: string;
  userId: string;
  authorName: string;
  content: string;
  likes: number;
  dislikes: number;
  replies: Reply[];
  createdAt: string;
  updatedAt: string;
}

export interface Reply {
  _id: string;
  commentId: string;
  userId: string;
  authorName: string;
  content: string;
  likes: number;
  dislikes: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  name: string;
  password: string;
}

export interface SignupCredentials {
  username: string;
  email: string;
  password: string;
}

export interface CreatePostData {
  name: string;
  title: string;
  body: string;
  tags?: Tag[];
  code?: Code;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
} 