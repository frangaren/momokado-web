import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { CreateDeckRequest } from '@momokado/library/api/create-deck/create-deck-request.dto';
import { CreateDeckResponse } from '@momokado/library/api/create-deck/create-deck-response.dto';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the create deck endpoint.
 */
const CREATE_DECK_URL = `${API_URL}/1/library/decks`;

/**
 * The create deck mutation hook.
 * @param options Options for the mutation hook.
 * @returns A create deck mutation.
 */
export function useCreateDeckMutation(
    options?: UseMutationOptions<CreateDeckResponse, AxiosError, CreateDeckRequest>,
): UseMutationResult<CreateDeckResponse, AxiosError, CreateDeckRequest> {
    const mutation = useMutation({
        mutationFn: request =>
            axios.post(
                CREATE_DECK_URL,
                {
                    name: request.name,
                    cards: request.cards.map(card => ({ type: card.type, contentId: card.content.id })),
                },
                { [RETRY_UNAUTHORIZED]: true },
            ),
        ...options,
    });
    return mutation;
}
