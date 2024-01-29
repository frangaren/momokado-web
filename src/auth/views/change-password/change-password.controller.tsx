import { useChangePasswordMutation } from '@momokado/auth/api/change-password/change-password.mutation';
import { useSignOutMutation } from '@momokado/auth/api/sign-out/sign-out.mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { ChangePasswordView } from '@momokado/auth/views/change-password/change-password.view';
import { useNotify } from '@momokado/common/notifications/use-notify';
import React, { useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

/**
 * The change password view controller props.
 */
export interface ChangePasswordControllerProps {}

/**
 * The change password view controller.
 */
export function ChangePasswordController(_props: ChangePasswordControllerProps): React.ReactNode {
    const navigate = useNavigate();
    const notify = useNotify();

    const { isSignedOut, accountId } = useAuth();

    const { mutate: changePassword } = useChangePasswordMutation();
    const doSubmit = React.useCallback(
        request => {
            changePassword(
                { id: accountId!, password: request.currentPassword, newPassword: request.newPassword },
                {
                    onSuccess: () => {
                        navigate('/');
                        notify({ type: 'success', text: 'Password changed successfully!' });
                    },
                    onError: () => {
                        notify({ type: 'error', text: 'The current password provided is not correct.' });
                    },
                },
            );
        },
        [changePassword, accountId, navigate, notify],
    );

    const { mutate: signOut } = useSignOutMutation();
    const doSignOut = useCallback(() => {
        signOut({});
    }, [signOut]);

    if (isSignedOut) return <Navigate to="/" />;

    return (
        <ChangePasswordView
            onSignOut={doSignOut}
            onSubmit={doSubmit}
        />
    );
}
