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
import { DefaultAppSkeletonController } from '@momokado/common/views/default-app-skeleton/default-app-skeleton.controller';
import { NotFoundController } from '@momokado/common/views/not-found/not-found.controller';
import { SearchController } from '@momokado/dictionary/views/search/search.controller';
import { DeckDetailController } from '@momokado/library/views/deck-detail/deck-detail.controller';
import { MyDecksController } from '@momokado/library/views/my-decks/my-decks.controller';
import { SelectDecksController } from '@momokado/library/views/select-decks/select-decks.controller';
import { StudyController } from '@momokado/study/views/study.controller';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <DefaultAppSkeletonController />,
        errorElement: <NotFoundController />,
        children: [
            {
                path: '/',
                element: <SearchController saveFactory={card => <SelectDecksController card={card} />} />,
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
            {
                path: '/my-decks',
                element: <MyDecksController />,
            },
            {
                path: '/deck/:id',
                element: <DeckDetailController />,
            },
            {
                path: '/deck/:id/study',
                element: <StudyController />,
            },
        ],
    },
]);
