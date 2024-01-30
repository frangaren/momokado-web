import { AddDeckDeck } from '@momokado/library/components/add-deck-deck/add-deck-deck';
import { Deck } from '@momokado/library/components/deck/deck';
import { Deck as DeckModel } from '@momokado/library/models/deck';
import { Flex, Grid, Heading } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the my decks view.
 */
export interface MyDecksViewProps {
    /**
     * The decks.
     */
    value: DeckModel[];

    /**
     * Event raised when a deck is created.
     */
    onCreated?: (name: string) => void;
}

export function MyDecksView({ value, onCreated }: MyDecksViewProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="5"
        >
            <Heading>My decks</Heading>
            <Grid
                columns={{ initial: '2', sm: '4' }}
                gap="5"
            >
                {value.map(deck => (
                    <Deck
                        key={deck.id}
                        value={deck}
                    />
                ))}

                <AddDeckDeck onCreated={onCreated} />
            </Grid>
        </Flex>
    );
}
