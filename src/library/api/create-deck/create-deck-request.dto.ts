import { Card } from '@momokado/library/models/card';

/**
 * A request to create a deck.
 */
export interface CreateDeckRequest {
    /**
     * The name of the deck.
     */
    name: string;

    /**
     * The list of cards to add.
     */
    cards: Card[];
}
