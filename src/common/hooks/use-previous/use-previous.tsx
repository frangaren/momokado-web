import React, { useEffect } from 'react';

/**
 * Retrieves the previous value.
 * @param value A value.
 * @returns The previous value.
 */
export function usePrevious<T>(value: T): T | undefined {
    const ref = React.useRef(value);

    useEffect(() => {
        ref.current = value;
    }, [value]);

    return ref.current;
}
