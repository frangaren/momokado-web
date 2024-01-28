import { RecoveryConfirmationSentView } from '@momokado/auth/views/recovery-confirmation-sent/recovery-confirmation-sent.view';
import React from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the recovery confirmation sent controller.
 */
export interface RecoveryConfirmationSentControllerProps {}

/**
 * The sign up verification sent controller.
 */
export function RecoveryConfirmationSentController(_props: RecoveryConfirmationSentControllerProps): React.ReactNode {
    const { state } = useLocation();
    return <RecoveryConfirmationSentView email={state?.email} />;
}
