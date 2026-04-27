export interface Category {
  id?: string; // équivalent de _id MongoDB

  name: string;

  slug: string;

  description?: string;

  parent?: string | null; // relation vers une autre catégorie

  createdAt?: Date;

  updatedAt?: Date;
}