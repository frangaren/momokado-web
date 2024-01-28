import { useSignOutMutation } from '@momokado/auth/api/sign-out/sign-out.mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { SignedInHomeView } from '@momokado/common/views/home/signed-in-home.view';
import { SignedOutHomeView } from '@momokado/common/views/home/signed-out-home.view';
import React, { useCallback } from 'react';

/**
 * The props for the home controller.
 */
export interface HomeControllerProps {}

/**
 * The home controller.
 */
export function HomeController(_props: HomeControllerProps): React.ReactNode {
    const { isSignedIn, isSignedOut } = useAuth();
    const { mutate: signOut } = useSignOutMutation();
    const doSignOut = useCallback(() => {
        signOut({});
    }, [signOut]);

    if (isSignedIn) return <SignedInHomeView onSignOut={doSignOut} />;
    if (isSignedOut) return <SignedOutHomeView />;
    return undefined;
}
