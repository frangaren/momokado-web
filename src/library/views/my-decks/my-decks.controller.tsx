import { useCreateDeckMutation } from '@momokado/library/api/create-deck/create-deck.mutation';
import { useListDecks } from '@momokado/library/api/list-decks/list-decks.query';
import { MyDecksView } from '@momokado/library/views/my-decks/my-decks.view';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';

/**
 * The props of my decks view controller..
 */
export interface MyDecksControllerProps {}

/**
 * My decks view controller.
 */
export function MyDecksController({}: MyDecksControllerProps): React.ReactNode {
    const queryClient = useQueryClient();

    const { data: decksData, isFetched } = useListDecks();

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

    const { mutate: createDeck } = useCreateDeckMutation();
    const doCreate = React.useCallback(
        newName => {
            createDeck(
                { name: newName, cards: [] },
                {
                    onSuccess: () => {
                        void queryClient.invalidateQueries({ queryKey: ['library', 'decks'] });
                    },
                },
            );
        },
        [queryClient, createDeck],
    );

    if (isFetched) {
        return (
            <MyDecksView
                value={sortedDecks}
                onCreated={doCreate}
            />
        );
    }
    return undefined;
}
