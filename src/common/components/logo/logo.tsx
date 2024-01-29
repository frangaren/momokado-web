import logoImage from '@momokado/assets/logo.svg';
import { Box, LayoutProps, MarginProps } from '@radix-ui/themes';
import React, { HTMLAttributes } from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The props for the logo
 */
export interface LogoProps extends MarginProps, LayoutProps, HTMLAttributes<HTMLImageElement> {
    /**
     * The size of the logo.
     */
    size?: 'auto' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
}

/**
 * The logo of the application.
 */
export function Logo({ size = '9', ...props }: LogoProps): React.ReactNode {
    return (
        <Box
            width="auto"
            height={size}
            asChild
            {...props}
        >
            <RouterLink to="/">
                <img
                    src={logoImage}
                    alt="Momokado logo"
                />
            </RouterLink>
        </Box>
    );
}
