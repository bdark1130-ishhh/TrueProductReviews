
export interface Product {
  id: string;
  name: string;
  category: string;
  rating: number;
  imageUrl: string;
  summary: string;
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  reviewDate: string;
  longReview?: string;
}

export type Category = 'All' | 'Tech' | 'Home' | 'Lifestyle' | 'Gaming';
