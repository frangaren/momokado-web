import { useRetrieveAccountQuery } from '@momokado/auth/api/retrieve-account/retrieve-account.query';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { Account } from '@momokado/auth/models/account';

/**
 * Retrieves the current account.
 * @returns The current account.
 */
export function useAccount(): Account | undefined {
    const { accountId } = useAuth();
    const { data: account } = useRetrieveAccountQuery(accountId!, { enabled: accountId !== undefined });
    return account;
}
