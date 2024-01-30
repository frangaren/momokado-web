import { RenameDeckRequest } from '@momokado/library/api/rename-deck/rename-deck-request.dto';
import { RenameDeckResponse } from '@momokado/library/api/rename-deck/rename-deck-response.dto';
import { retrieveDeck } from '@momokado/library/api/retrieve-deck/retrieve-deck.query';
import { updateDeck } from '@momokado/library/api/update-deck/update-deck.mutation';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

/**
 * Mutation that renames a deck.
 * @param options Options for the rename to deck hook.
 * @returns A rename deck mutation.
 */
export function useRenameDeckMutation(
    options?: UseMutationOptions<RenameDeckResponse, AxiosError, RenameDeckRequest>,
): UseMutationResult<RenameDeckResponse, AxiosError, RenameDeckRequest> {
    const mutation = useMutation({
        mutationFn: async request => {
            const deck = await retrieveDeck(request.id);
            deck.name = request.name;
            const result = await updateDeck(deck);
            return result;
        },
        ...options,
    });
    return mutation;
}
