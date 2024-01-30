import { Deck } from '@momokado/library/models/deck';

/**
 * The list decks response
 */
export interface ListDecksResponse {
    /**
     * The decks.
     */
    decks: Deck[];
}
