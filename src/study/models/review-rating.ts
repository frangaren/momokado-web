/**
 * A rating for a review.
 */
export enum ReviewRating {
    /**
     * The response was wrong.
     */
    AGAIN = 'again',

    /**
     * The response was right but took to long.
     */
    HARD = 'hard',

    /**
     * The response was right.
     */
    GOOD = 'good',

    /**
     * The response was right and remembered fast.
     */
    EASY = 'easy',
}
