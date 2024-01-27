import { Container as RadixContainer } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the app container.
 */
export interface AppContainerProps {
    /**
     * The children of the container.
     */
    children?: React.ReactNode | undefined;
}

/**
 * The container for the application.
 */
export function AppContainer({ children }: AppContainerProps): React.ReactNode {
    return (
        <RadixContainer
            size="2"
            mx="5"
            mb="9"
        >
            {children}
        </RadixContainer>
    );
}
