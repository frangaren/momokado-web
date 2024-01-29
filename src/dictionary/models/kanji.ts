/**
 * A kanji.
 */
export interface Kanji {
    /**
     * The id of the word.
     */
    id: number;

    /**
     * The kanji.
     */
    kanji: string;

    /**
     * The readings.
     */
    readings: string[];

    /**
     * The meanings.
     */
    meanings: string[];
}
