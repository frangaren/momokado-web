import { InjectionToken } from '@momokado/common/components/injection/injection-slot';
import {
    getInjectionSlotNodeToken,
    isInjectionSlotNode,
} from '@momokado/common/components/injection/injection-slot-node';
import React from 'react';

/**
 * Gets the slots of a component.
 * @param children The children of the component.
 * @returns The slots of the component.
 */
export function useInjectionSlots(
    children?: React.ReactNode | undefined,
): Record<InjectionToken, React.ReactNode | undefined> {
    const slots = React.useMemo(() => {
        const slots = {};
        React.Children.forEach(children, child => {
            if (!isInjectionSlotNode(child)) return;
            const token = getInjectionSlotNodeToken(child);
            slots[token] = child.props.children;
        });
        return slots;
    }, [children]);
    return slots;
}
