export type UserRole = "user" | "admin";

export interface Vote {
  book: string; // ObjectId → string
  value: 1 | -1; // like / dislike
}

export interface User {
  id?: string;

  firstName: string;
  lastName: string;

  email: string;
  password: string;

  role: UserRole;

  avatar?: string;

  isActive: boolean;

  favoriteBooks: string[];

  wishlist: string[];

  votes: Vote[];

  resetPasswordToken?: string;
  resetPasswordExpires?: Date;

  createdAt?: Date;
  updatedAt?: Date;
}