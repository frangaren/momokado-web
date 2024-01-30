import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UpdateDeckRequest } from '@momokado/library/api/update-deck/update-deck-request.dto';
import { UpdateDeckResponse } from '@momokado/library/api/update-deck/update-deck-response.dto';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the update deck endpoint.
 */
const UPDATE_DECK_URL = ({ id }): string => `${API_URL}/1/library/decks/${id}`;

/**
 * The update deck mutation hook.
 * @param options Options for the update deck hook.
 * @returns An update deck mutation.
 */
export function useUpdateDeckMutation(
    options?: UseMutationOptions<UpdateDeckResponse, AxiosError, UpdateDeckRequest>,
): UseMutationResult<UpdateDeckResponse, AxiosError, UpdateDeckRequest> {
    const mutation = useMutation({
        mutationFn: async request => updateDeck(request),
        ...options,
    });
    return mutation;
}

/**
 * Updates a deck.
 * @param request The update deck request.
 * @returns The update deck response.
 */
export async function updateDeck(request: UpdateDeckRequest): Promise<UpdateDeckResponse> {
    const response = await axios.put(
        UPDATE_DECK_URL({ id: request.id }),
        {
            name: request.name,
            cards: request.cards.map(card => ({ type: card.type, contentId: card.content.id })),
        },
        {
            [RETRY_UNAUTHORIZED]: true,
        },
    );
    return response.data;
}
