/**
 * A request to change the password.
 */
export interface ChangePasswordRequest {
    /**
     * The id.
     */
    id: number;

    /**
     * The new password.
     */
    newPassword: string;

    /**
     * The current password.
     */
    password: string;
}
