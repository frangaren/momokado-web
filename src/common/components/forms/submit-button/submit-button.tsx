import { Button } from '@radix-ui/themes';
import { useFormikContext } from 'formik';
import React from 'react';

/**
 * The submit button props.
 */
export interface SubmitButtonProps {
    /**
     * The children of the button.
     */
    children?: React.ReactNode | undefined;
}

/**
 * A submit button.
 */
export function SubmitButton({ children = 'Submit' }: SubmitButtonProps): React.ReactNode {
    const { isValid, dirty } = useFormikContext();
    return (
        <Button
            type="submit"
            disabled={!isValid || !dirty}
        >
            {children}
        </Button>
    );
}
