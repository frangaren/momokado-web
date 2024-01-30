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

    /**
     * Should force the form to be dirty?
     */
    forceDirty?: boolean;
}

/**
 * A submit button.
 */
export function SubmitButton({ children = 'Submit', forceDirty = false }: SubmitButtonProps): React.ReactNode {
    const { isValid, dirty } = useFormikContext();
    return (
        <Button
            type="submit"
            disabled={!isValid || (forceDirty && !dirty)}
        >
            {children}
        </Button>
    );
}
