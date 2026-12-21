export type TGoogleReview = {
  author: string;
  rating: number;
  text: string;
  featured?: boolean;
};

export type TReviewsSectionProps = {
  className?: string;
  containerClassName?: string;
};
