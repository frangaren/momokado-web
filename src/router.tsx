import { RecoveryChangePasswordController } from '@momokado/auth/views/recovery-change-password/recover-change-password.controller';
import { RecoveryCompleteController } from '@momokado/auth/views/recovery-complete/recovery-complete.controller';
import { RecoveryConfirmationSentController } from '@momokado/auth/views/recovery-confirmation-sent/recovery-confirmation-sent.controller';
import { RecoveryController } from '@momokado/auth/views/recovery/recovery.controller';
import { SignInController } from '@momokado/auth/views/sign-in/sign-in.controller';
import { SignUpVerificationController } from '@momokado/auth/views/sign-up-verification-complete/sign-up-verification.controller';
import { SignUpVerificationSentController } from '@momokado/auth/views/sign-up-verification-sent/sign-up-verification-sent.controller';
import { SignUpController } from '@momokado/auth/views/sign-up/sign-up.controller';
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
        path: '/sign-up/1',
        element: <SignUpVerificationSentController />,
    },
    {
        path: '/sign-up/2',
        element: <SignUpVerificationController />,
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
]);
