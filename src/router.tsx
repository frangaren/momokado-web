import { ChangeEmailController } from '@momokado/auth/views/change-email/change-email.controller';
import { ChangePasswordController } from '@momokado/auth/views/change-password/change-password.controller';
import { RecoveryChangePasswordController } from '@momokado/auth/views/recovery-change-password/recover-change-password.controller';
import { RecoveryCompleteController } from '@momokado/auth/views/recovery-complete/recovery-complete.controller';
import { RecoveryConfirmationSentController } from '@momokado/auth/views/recovery-confirmation-sent/recovery-confirmation-sent.controller';
import { RecoveryController } from '@momokado/auth/views/recovery/recovery.controller';
import { SignInController } from '@momokado/auth/views/sign-in/sign-in.controller';
import { SignUpController } from '@momokado/auth/views/sign-up/sign-up.controller';
import { VerificationController } from '@momokado/auth/views/verification-complete/verification.controller';
import { VerificationSentController } from '@momokado/auth/views/verification-sent/verification-sent.controller';
import { HomeController } from '@momokado/common/views/home/home.controller';
import { NotFoundController } from '@momokado/common/views/not-found/not-found.controller';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeController />,
        errorElement: <NotFoundController />,
    },
    {
        path: '/sign-up',
        element: <SignUpController />,
    },
    {
        path: '/verify',
        element: <VerificationSentController />,
    },
    {
        path: '/verify/1',
        element: <VerificationController />,
    },
    {
        path: '/sign-in',
        element: <SignInController />,
    },
    {
        path: '/recovery',
        element: <RecoveryController />,
    },
    {
        path: '/recovery/1',
        element: <RecoveryConfirmationSentController />,
    },
    {
        path: '/recovery/2',
        element: <RecoveryChangePasswordController />,
    },
    {
        path: '/recovery/3',
        element: <RecoveryCompleteController />,
    },
    {
        path: '/change-email',
        element: <ChangeEmailController />,
    },
    {
        path: '/change-password',
        element: <ChangePasswordController />,
    },
]);
