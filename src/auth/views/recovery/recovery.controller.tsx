import { useRequestRecoverMutation } from '@momokado/auth/services/request-recover/request-recover.mutation';
import { RecoveryView } from '@momokado/auth/views/recovery/recovery.view';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * The props for the recovery controller.
 */
export interface RecoveryController {}

/**
 * The recovery controller.
 */
export function RecoveryController(_props: RecoveryController): React.ReactNode {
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

    return (
        <RecoveryView
            initialEmail={state?.email ?? ''}
            onSubmit={doSubmit}
        />
    );
}
