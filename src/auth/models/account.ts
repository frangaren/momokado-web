/**
 * An account.
 */
export interface Account {
    /**
     * The id of the user.
     */
    id: number;

    /**
     * The email of the user.
     */
    email: string;

    /**
     * Is the email verified?
     */
    isVerified: boolean;
}
