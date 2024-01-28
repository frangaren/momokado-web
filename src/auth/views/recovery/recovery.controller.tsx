import { useRequestRecoverMutation } from '@momokado/auth/api/request-recover/request-recover.mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { RecoveryView } from '@momokado/auth/views/recovery/recovery.view';
import React from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

/**
 * The props for the recovery controller.
 */
export interface RecoveryController {}

/**
 * The recovery controller.
 */
export function RecoveryController(_props: RecoveryController): React.ReactNode {
    const { isSignedIn } = useAuth();
    const { state } = useLocation();
    const navigate = useNavigate();
    const { mutate: requestRecover } = useRequestRecoverMutation();
    const doSubmit = React.useCallback(
        request => {
            requestRecover(request, {
                onSuccess: (_response, request) => {
                    navigate(`/recovery/1`, { state: { email: request.email }, replace: true });
                },
            });
        },
        [requestRecover, navigate],
    );

    if (isSignedIn) return <Navigate to="/" />;
    return (
        <RecoveryView
            initialEmail={state?.email ?? ''}
            onSubmit={doSubmit}
        />
    );
}
