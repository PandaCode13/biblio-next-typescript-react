export interface Book {
  id?: string; // MongoDB _id (optionnel côté création)

  title: string;

  authors: string[];

  isbn?: string;

  description?: string;

  coverImage?: string;

  pdfBook?: string;

  category?: string; // ObjectId → string

  language?: string;

  publisher?: string;

  publishedDate?: Date;

  resume?: string;

  tags?: string[];

  ratings: {
    average: number;
    count: number;
  };

  likesCount: number;

  dislikesCount: number;

  visible: boolean;

  createdAt?: Date;

  updatedAt?: Date;
}