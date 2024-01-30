import { CardType } from '@momokado/library/models/card-type';
import { ReviewRating } from '@momokado/study/models/review-rating';

/**
 * A review.
 */
export interface Review {
    /**
     * The type of concept.
     */
    conceptType: CardType;

    /**
     * The id of the concept.
     */
    conceptId: number;

    /**
     * The rating of the concept.
     */
    rating: ReviewRating;
}
