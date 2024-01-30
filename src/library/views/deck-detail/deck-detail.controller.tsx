import { useDeleteDeckMutation } from '@momokado/library/api/delete-deck/delete-deck.mutation';
import { useRemoveFromDeckMutation } from '@momokado/library/api/remove-from-deck/remove-from-deck.mutation';
import { useRenameDeckMutation } from '@momokado/library/api/rename-deck/rename-deck.mutation';
import { useRetrieveDeckQuery } from '@momokado/library/api/retrieve-deck/retrieve-deck.query';
import { DeckDetailView } from '@momokado/library/views/deck-detail/deck-detail.view';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

/**
 * The deck detail controller props.
 */
export interface DeckDetailControllerProps {}

/**
 * The deck detail controller.
 */
export function DeckDetailController({}: DeckDetailControllerProps): React.ReactNode {
    const queryClient = useQueryClient();

    const { id } = useParams();
    const { data: deck, isFetched } = useRetrieveDeckQuery(parseInt(id!), { enabled: id !== undefined });

    const navigate = useNavigate();

    const { mutate: deleteDeck } = useDeleteDeckMutation();
    const doDelete = React.useCallback(() => {
        deleteDeck(
            { id: parseInt(id!) },
            {
                onSuccess: () => {
                    navigate('/my-decks');
                },
            },
        );
    }, [deleteDeck, id, navigate]);

    const { mutate: renameDeck } = useRenameDeckMutation();
    const doRename = React.useCallback(
        newName => {
            queryClient.setQueryData(['library', 'decks', parseInt(id!)], {
                ...deck,
                name: newName,
            });
            renameDeck(
                { id: parseInt(id!), name: newName },
                {
                    onSuccess: () => {
                        void queryClient.invalidateQueries({ queryKey: ['library', 'decks', parseInt(id!)] });
                    },
                },
            );
        },
        [renameDeck, id, queryClient, deck],
    );

    const { mutate: removeCard } = useRemoveFromDeckMutation();
    const doRemoveCard = React.useCallback(
        card => {
            queryClient.setQueryData(['library', 'decks', deck!.id], {
                id: deck!.id,
                name: deck!.name,
                cards: deck!.cards.filter(c => !(c.type === card.type && c.content.id === card.content.id)),
            });
            removeCard(
                { id: deck!.id, card: card },
                {
                    onSuccess: () => {
                        void queryClient.invalidateQueries({ queryKey: ['library', 'decks', parseInt(id!)] });
                    },
                },
            );
        },
        [queryClient, deck, id, removeCard],
    );

    if (isFetched) {
        return (
            <DeckDetailView
                value={deck!}
                onDelete={doDelete}
                onRename={doRename}
                onRemoveCard={doRemoveCard}
            />
        );
    }
    return undefined;
}
