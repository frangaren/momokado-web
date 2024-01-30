import { Card } from '@momokado/library/models/card';

/**
 * A request to update a deck.
 */
export interface UpdateDeckRequest {
    /**
     * The id of the deck.
     */
    id: number;

    /**
     * The name of the deck.
     */
    name: string;

    /**
     * The cards.
     */
    cards: Card[];
}
