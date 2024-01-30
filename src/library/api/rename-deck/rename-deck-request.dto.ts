/**
 * A request to rename  a deck.
 */
export interface RenameDeckRequest {
    /**
     * The id of the deck.
     */
    id: number;

    /**
     * The new name.
     */
    name: string;
}
