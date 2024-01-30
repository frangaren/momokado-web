import { Card } from '@momokado/library/models/card';

/**
 * A request to add a card to a deck.
 */
export interface AddToDeckRequest {
    /**
     * The id of the deck.
     */
    id: number;

    /**
     * The card to add.
     */
    card: Card;
}
