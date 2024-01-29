import { useAssertSignedOut } from '@momokado/auth/hooks/use-assert-signed-out/use-assert-signed-out';
import { RecoveryCompleteView } from '@momokado/auth/views/recovery-complete/recovery-complete.view';
import React from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the recovery complete view controller.
 */
export interface RecoveryCompleteControllerProps {}

/**
 * The recovery complete view controller.
 */
export function RecoveryCompleteController(_props: RecoveryCompleteControllerProps): React.ReactNode {
    useAssertSignedOut();

    const { state } = useLocation();

    return <RecoveryCompleteView email={state.email ?? ''} />;
}
