/**
 * A request to recover an account.
 */
export interface RecoverRequest {
    /**
     * The recovery token sent to the account email.
     */
    token: string;

    /**
     * The new password.
     */
    password: string;
}
