import { SignUpVerificationController } from '@momokado/auth/sign-up-verification-complete/sign-up-verification.controller';
import { SignUpVerificationSentController } from '@momokado/auth/sign-up-verification-sent/sign-up-verification-sent.controller';
import { SignUpController } from '@momokado/auth/sign-up/sign-up.controller';
import { NotFoundController } from '@momokado/common/views/not-found/not-found.controller';
import { HomeView } from '@momokado/home';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeView />,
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
]);
