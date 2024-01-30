import { AddToDeckRequest } from '@momokado/library/api/add-to-deck/add-to-deck-request.dto';
import { AddToDeckResponse } from '@momokado/library/api/add-to-deck/add-to-deck-response.dto';
import { retrieveDeck } from '@momokado/library/api/retrieve-deck/retrieve-deck.query';
import { updateDeck } from '@momokado/library/api/update-deck/update-deck.mutation';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

/**
 * The add to deck mutation hook.
 * @param options Options for the add to deck hook.
 * @returns An add to deck mutation.
 */
export function useAddToDeckMutation(
    options?: UseMutationOptions<AddToDeckResponse, AxiosError, AddToDeckRequest>,
): UseMutationResult<AddToDeckResponse, AxiosError, AddToDeckRequest> {
    const mutation = useMutation({
        mutationFn: async request => {
            const deck = await retrieveDeck(request.id);
            deck.cards.push(request.card);
            const result = await updateDeck(deck);
            return result;
        },
        ...options,
    });
    return mutation;
}
