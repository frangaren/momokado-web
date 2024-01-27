import {
    INJECTION_SLOT,
    INJECTION_TOKEN_PROVIDED_IN_PROPS,
    InjectionSlot,
    InjectionSlotPropsWithToken,
    InjectionToken,
} from '@momokado/common/components/injection/injection-slot';
import React from 'react';

/**
 * An injection slot node.
 */
export interface InjectionSlotNode<
    S extends InjectionSlot = InjectionSlot,
    P extends Parameters<S>[0] = Parameters<S>[0],
> extends React.ReactElement<P, S> {}

/**
 * Checks if a node is an injection slot node.
 * @param node A React node.
 * @returns `true` if the node is an injection slot node, `false` otherwise.
 */
export function isInjectionSlotNode(node?: React.ReactNode | undefined): node is InjectionSlotNode {
    if (!node) return false;
    if (typeof node !== 'object') return false;
    if (!('type' in node)) return false;
    if (typeof node.type !== 'function') return false;
    if (!(INJECTION_SLOT in node.type)) return false;
    const slotValue = node.type[INJECTION_SLOT];
    return slotValue !== undefined && slotValue !== null;
}

/**
 * Gets the injection token from an injection slot node.
 * @param node An injection slot node.
 * @returns The injection token.
 */
export function getInjectionSlotNodeToken(node: InjectionSlotNode): InjectionToken {
    const mark = node.type[INJECTION_SLOT];
    if (mark === INJECTION_TOKEN_PROVIDED_IN_PROPS) {
        const props = node.props as InjectionSlotPropsWithToken;
        return props.token;
    }
    return mark as InjectionToken;
}
