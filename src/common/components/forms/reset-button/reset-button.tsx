import { Button } from '@radix-ui/themes';
import { useFormikContext } from 'formik';
import React from 'react';

/**
 * The reset button props.
 */
export interface ResetButtonProps {
    /**
     * The children of the button.
     */
    children?: React.ReactNode | undefined;
}

/**
 * A reset button.
 */
export function ResetButton({ children = 'Reset' }: ResetButtonProps): React.ReactNode {
    const { isValid } = useFormikContext();
    return (
        <Button
            type="reset"
            disabled={!isValid}
        >
            {children}
        </Button>
    );
}
