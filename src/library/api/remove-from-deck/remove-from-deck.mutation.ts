import { RemoveFromDeckRequest } from '@momokado/library/api/remove-from-deck/remove-from-deck-request.dto';
import { RemoveFromDeckResponse } from '@momokado/library/api/remove-from-deck/remove-from-deck-response.dto';
import { retrieveDeck } from '@momokado/library/api/retrieve-deck/retrieve-deck.query';
import { updateDeck } from '@momokado/library/api/update-deck/update-deck.mutation';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

/**
 * The remove from deck mutation hook.
 * @param options Options for the remove from deck hook.
 * @returns An remove from deck mutation.
 */
export function useRemoveFromDeckMutation(
    options?: UseMutationOptions<RemoveFromDeckResponse | undefined, AxiosError, RemoveFromDeckRequest>,
): UseMutationResult<RemoveFromDeckResponse | undefined, AxiosError, RemoveFromDeckRequest> {
    const mutation = useMutation({
        mutationFn: async request => {
            const deck = await retrieveDeck(request.id);
            const cardIndex = deck.cards.findIndex(
                card => card.content.id === request.card.content.id && card.type === request.card.type,
            );
            if (cardIndex === -1) return;
            deck.cards.splice(cardIndex, 1);
            const result = await updateDeck(deck);
            return result;
        },
        ...options,
    });
    return mutation;
}
