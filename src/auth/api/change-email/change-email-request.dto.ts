/**
 * A request to change the email.
 */
export interface ChangeEmailRequest {
    /**
     * The id.
     */
    id: number;

    /**
     * The new email.
     */
    newEmail: string;

    /**
     * The current password.
     */
    password: string;
}
