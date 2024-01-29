import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import React from 'react';
import { Outlet } from 'react-router-dom';

/**
 * The default app layout props.
 */
export interface DefaultAppSkeletonViewProps {
    /**
     * Is signed in?
     */
    signedIn?: boolean;

    /**
     * Is signed out?
     */
    signedOut?: boolean;

    /**
     * Sign out event.
     */
    onSignOut?: () => void;

    /**
     * Optional children to use instead of outlet.
     */
    children?: React.ReactNode[] | React.ReactNode | undefined;
}

/**
 * The default app layout.
 */
export function DefaultAppSkeletonView({
    signedIn = false,
    signedOut = false,
    onSignOut,
    children,
}: DefaultAppSkeletonViewProps): React.ReactNode {
    const doSignOut = React.useCallback(() => onSignOut?.(), [onSignOut]);
    return (
        <AppContainer>
            <TopBar
                signedIn={signedIn}
                signedOut={signedOut}
                onSignOut={doSignOut}
            />
            {children ?? <Outlet />}
        </AppContainer>
    );
}
