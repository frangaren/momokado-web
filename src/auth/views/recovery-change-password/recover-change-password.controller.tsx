import { useRecoverMutation } from '@momokado/auth/api/recover/recover.mutation';
import { useAssertSignedOut } from '@momokado/auth/hooks/use-assert-signed-out/use-assert-signed-out';
import { RecoveryChangePasswordFailureView } from '@momokado/auth/views/recovery-change-password/recovery-change-password-failure.view';
import { RecoveryChangePasswordView } from '@momokado/auth/views/recovery-change-password/recovery-change-password.view';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * The props for the recovery change password controller.
 */
export interface RecoveryChangePasswordControllerProps {}

/**
 * The recovery change password controller.
 */
export function RecoveryChangePasswordController(_props: RecoveryChangePasswordControllerProps): React.ReactNode {
    useAssertSignedOut();

    const { search } = useLocation();
    const { recoveryToken, email } = React.useMemo(() => {
        const params = new URLSearchParams(search);
        const recoveryToken = params.get('recover_token');
        const email = params.get('email');
        return { recoveryToken, email };
    }, [search]);

    const navigate = useNavigate();
    const { mutate: recover, isError } = useRecoverMutation();
    const doSubmit = React.useCallback(
        request => {
            recover(
                {
                    password: request.password,
                    token: recoveryToken!,
                },
                {
                    onSuccess: (_response, _request) => {
                        navigate(`/recovery/3`, { state: { email: email }, replace: true });
                    },
                },
            );
        },
        [recover, navigate, recoveryToken, email],
    );

    if (isError) return <RecoveryChangePasswordFailureView />;
    return <RecoveryChangePasswordView onSubmit={doSubmit} />;
}
