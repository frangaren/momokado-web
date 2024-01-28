/**
 * A request to sign in.
 */
export interface SignInRequest {
    /**
     * The email of the account.
     */
    email: string;

    /**
     * The password of the account.
     */
    password: string;
}
