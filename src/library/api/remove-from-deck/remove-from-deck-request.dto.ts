import { Card } from '@momokado/library/models/card';

/**
 * A request to remove a card from a deck.
 */
export interface RemoveFromDeckRequest {
    /**
     * The id of the deck.
     */
    id: number;

    /**
     * The card to remove.
     */
    card: Card;
}
