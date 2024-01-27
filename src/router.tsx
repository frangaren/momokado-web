import { SignUpVerificationController } from '@momokado/auth/sign-up-verification/sign-up-verification.controller';
import { SignUpController } from '@momokado/auth/sign-up/sign-up.controller';
import { HomeView } from '@momokado/home';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeView />,
    },
    {
        path: '/sign-up',
        element: <SignUpController />,
    },
    {
        path: '/sign-up/1',
        element: <SignUpVerificationController />,
    },
]);
