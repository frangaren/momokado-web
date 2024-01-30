import { Card } from '@momokado/library/models/card';

/**
 * A deck.
 */
export interface Deck {
    /**
     * The id of the deck.
     */
    id: number;

    /**
     * The name of the deck.
     */
    name: string;

    /**
     * The list of cards of the deck.
     */
    cards: Card[];
}
