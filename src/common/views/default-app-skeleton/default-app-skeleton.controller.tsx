import { useSignOutMutation } from '@momokado/auth/api/sign-out/sign-out.mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { DefaultAppSkeletonView } from '@momokado/common/views/default-app-skeleton/default-app-skeleton.view';
import React from 'react';

/**
 * The default app skeleton controller props.
 */
export interface DefaultAppSkeletonControllerProps {
    /**
     * Optional children to use instead of outlet.
     */
    children?: React.ReactNode[] | React.ReactNode | undefined;
}

/**
 * The default app skeleton controller.
 */
export function DefaultAppSkeletonController({ children }: DefaultAppSkeletonControllerProps): React.ReactNode {
    const { isSignedIn, isSignedOut } = useAuth();

    const { mutate: signOut } = useSignOutMutation();
    const doSignOut = React.useCallback(() => {
        signOut({});
    }, [signOut]);

    return (
        <DefaultAppSkeletonView
            signedIn={isSignedIn}
            signedOut={isSignedOut}
            onSignOut={doSignOut}
            children={children}
        />
    );
}
