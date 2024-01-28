import { Box, Flex } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the fullscreen container.
 */
export interface FullscreenProps {
    /**
     * The children of the element.
     */
    children?: React.ReactNode | undefined;
}

/**
 * A fullscreen container.
 */
export function Fullscreen({ children }: FullscreenProps): React.ReactNode {
    return (
        <Flex
            position="fixed"
            top="0"
            right="0"
            bottom="0"
            left="0"
            direction="row"
            justify="center"
        >
            <Box
                position="absolute"
                width="100%"
                height="100%"
                mx="auto"
                style={{
                    maxWidth: 'calc(var(--container-2) + 2 * var(--space-5))',
                    paddingLeft: 'var(--space-5)',
                    paddingRight: 'var(--space-5)',
                }}
            >
                {children}
            </Box>
        </Flex>
    );
}
