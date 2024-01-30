import { useAddToDeckMutation } from '@momokado/library/api/add-to-deck/add-to-deck.mutation';
import { useCreateDeckMutation } from '@momokado/library/api/create-deck/create-deck.mutation';
import { useListDecks } from '@momokado/library/api/list-decks/list-decks.query';
import { useRemoveFromDeckMutation } from '@momokado/library/api/remove-from-deck/remove-from-deck.mutation';
import { Card } from '@momokado/library/models/card';
import { SelectDecksView } from '@momokado/library/views/select-decks/select-decks.view';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';

/**
 * The select decks view controller.
 */
export interface SelectDecksControllerProps {
    /**
     * The card to save.
     */
    card: Card;
}

/**
 * The select decks controller.
 */
export function SelectDecksController({ card }: SelectDecksControllerProps): React.ReactNode {
    const queryClient = useQueryClient();

    const { data: decksData } = useListDecks();
    const values = React.useMemo(() => {
        if (!decksData) return {};
        return Object.fromEntries(
            decksData.decks.map(deck => [
                deck.id,
                !!deck.cards.find(deckCard => deckCard.content.id === card.content.id && deckCard.type === card.type),
            ]),
        );
    }, [decksData, card]);

    const sortedDecks = React.useMemo(() => {
        if (!decksData) return [];
        const decks = [...decksData.decks];
        decks.sort((a, b) => {
            if (a.name < b.name) return -1;
            else if (a.name > b.name) return 1;
            else return 0;
        });
        return decks;
    }, [decksData]);

    const { mutate: addToDeck } = useAddToDeckMutation();
    const { mutate: removeFromDeck } = useRemoveFromDeckMutation();
    const doChange = React.useCallback(
        newValues => {
            for (const [key, newValue] of Object.entries(newValues)) {
                const value = values[key];
                if (newValue && !value) {
                    const updated = {
                        decks: decksData!.decks.map(deck =>
                            deck.id === parseInt(key)
                                ? {
                                      id: deck.id,
                                      name: deck.name,
                                      cards: [...deck.cards, card],
                                  }
                                : deck,
                        ),
                    };
                    queryClient.setQueryData(['library', 'decks'], updated);
                    addToDeck(
                        { id: parseInt(key), card: card },
                        {
                            onSuccess: () => {
                                void queryClient.invalidateQueries({ queryKey: ['library', 'decks'] });
                            },
                        },
                    );
                } else if (!newValue && value) {
                    const updated = {
                        decks: decksData!.decks.map(deck =>
                            deck.id === parseInt(key)
                                ? {
                                      id: deck.id,
                                      name: deck.name,
                                      cards: deck.cards.filter(
                                          c => !(c.type === card.type && c.content.id === card.content.id),
                                      ),
                                  }
                                : deck,
                        ),
                    };
                    queryClient.setQueryData(['library', 'decks'], updated);
                    removeFromDeck(
                        { id: parseInt(key), card: card },
                        {
                            onSuccess: () => {
                                void queryClient.invalidateQueries({ queryKey: ['library', 'decks'] });
                            },
                        },
                    );
                }
            }
        },
        [addToDeck, removeFromDeck, card, values, queryClient, decksData],
    );

    const { mutate: createDeck } = useCreateDeckMutation();
    const doCreate = React.useCallback(
        newName => {
            createDeck(
                { name: newName, cards: [card] },
                {
                    onSuccess: () => {
                        void queryClient.invalidateQueries({ queryKey: ['library', 'decks'] });
                    },
                },
            );
        },
        [card, queryClient, createDeck],
    );

    return (
        <SelectDecksView
            value={values}
            onChange={doChange}
            decks={sortedDecks}
            onCreateDeck={doCreate}
        />
    );
}
