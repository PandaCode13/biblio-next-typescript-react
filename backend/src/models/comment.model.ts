export interface Comment {
  id?: string;

  book: string; // ObjectId → string
  user: string; // ObjectId → string

  text: string;

  createdAt?: Date;
  updatedAt?: Date;
}