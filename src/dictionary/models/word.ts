/**
 * A word.
 */
export interface Word {
    /**
     * The id of the word.
     */
    id: number;

    /**
     * The word.
     */
    word: string;

    /**
     * The reading.
     */
    reading: string;

    /**
     * The meanings.
     */
    meanings: string[];
}
