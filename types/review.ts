import type { Id, ISODateString } from "./common";

export type ReviewStatus = "pending" | "approved" | "rejected";

export interface Review {
  id: Id;
  productId: Id;
  userId: Id;
  rating: number;
  title: string | null;
  comment: string;
  status: ReviewStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface CreateReviewInput {
  rating: number;
  title?: string;
  comment: string;
}

export interface UpdateReviewInput {
  rating?: number;
  title?: string;
  comment?: string;
  status?: ReviewStatus;
}

export interface ReviewSummary {
  id: Id;
  userId: Id;
  rating: number;
  title: string | null;
  comment: string;
  createdAt: ISODateString;
}
