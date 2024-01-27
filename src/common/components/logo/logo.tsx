import logoImage from '@momokado/assets/logo.svg';
import { Box } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the logo
 */
export interface LogoProps {
    /**
     * The size of the logo.
     */
    size?: 'auto' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
}

/**
 * The logo of the application.
 */
export function Logo({ size = '9' }: LogoProps): React.ReactNode {
    return (
        <Box
            width="auto"
            height={size}
            asChild
        >
            <img
                src={logoImage}
                alt="Momokado logo"
            />
        </Box>
    );
}
