import { useChangeEmailMutation } from '@momokado/auth/api/change-email/change-email.mutation';
import { useRetrieveAccountQuery } from '@momokado/auth/api/retrieve-account/retrieve-account.query';
import { useSignOutMutation } from '@momokado/auth/api/sign-out/sign-out.mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { ChangeEmailView } from '@momokado/auth/views/change-email/change-email.view';
import { useNotify } from '@momokado/common/notifications/use-notify';
import React, { useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

/**
 * The change email view controller props.
 */
export interface ChangeEmailControllerProps {}

/**
 * The change email view controller.
 */
export function ChangeEmailController(_props: ChangeEmailControllerProps): React.ReactNode {
    const navigate = useNavigate();
    const notify = useNotify();

    const { isSignedOut, accountId } = useAuth();

    const { data: account, isFetched } = useRetrieveAccountQuery(accountId!, { enabled: accountId !== undefined });

    const { mutate: changeEmail } = useChangeEmailMutation();
    const doSubmit = React.useCallback(
        request => {
            changeEmail(
                { id: accountId!, password: request.password, newEmail: request.newEmail },
                {
                    onSuccess: () => {
                        navigate('/verify', { state: { email: request.newEmail } });
                    },
                    onError: () => {
                        notify({ type: 'error', text: 'The password provided is not correct.' });
                    },
                },
            );
        },
        [changeEmail, accountId, navigate, notify],
    );

    const { mutate: signOut } = useSignOutMutation();
    const doSignOut = useCallback(() => {
        signOut({});
    }, [signOut]);

    if (isSignedOut) return <Navigate to="/" />;
    if (isFetched) {
        return (
            <ChangeEmailView
                initialEmail={account?.email}
                onSignOut={doSignOut}
                onSubmit={doSubmit}
            />
        );
    }
    return;
}
