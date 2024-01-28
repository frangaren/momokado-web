/**
 * The authentication information.
 */
export interface Auth {
    /**
     * Is the auth information loaded?
     */
    isLoading: boolean;

    /**
     * Is signed in?
     */
    isSignedIn: boolean;

    /**
     * Is signed out?
     */
    isSignedOut: boolean;

    /**
     * The account id.
     */
    accountId?: number;

    /**
     * Refreshes de auth information.
     */
    refreshAuth: () => Promise<void>;
}
