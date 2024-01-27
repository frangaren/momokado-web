import React from 'react';

/**
 * The propos of a component with slots.
 */
export interface SlottedComponentProps {
    /**
     * The children of the component.
     */
    children?: React.ReactNode | undefined;
}

/**
 * The props for an injection slot.
 */
export interface InjectionSlotProps {
    /**
     * The children of the injection slot.
     */
    children?: React.ReactNode | undefined;
}

/**
 * The injection token.
 */
export type InjectionToken = string | number | symbol;

/**
 * The props for an injection slot.
 */
export interface InjectionSlotPropsWithToken extends InjectionSlotProps {
    /**
     * The injection token.
     */
    token: InjectionToken;
}

/**
 * Symbol used to mark injection slots.
 */
export const INJECTION_SLOT = Symbol('InjectionSlot');

/**
 * A value that can appear in the injection slot mark that indicates that the
 * token is provided via props.
 */
export const INJECTION_TOKEN_PROVIDED_IN_PROPS = { [Symbol('TokenProvidedInProps')]: true };

/**
 * An injection slot without a binded injection token.
 */
export type UnbindedInjectionSlot<P extends object = object> = ((
    props: InjectionSlotPropsWithToken & P,
) => React.ReactNode) & {
    [INJECTION_SLOT]: typeof INJECTION_TOKEN_PROVIDED_IN_PROPS;
};

/**
 * An injection slot with a binded injection token.
 */
export type BindedInjectionSlot<P extends object = object> = ((props: InjectionSlotProps & P) => React.ReactNode) & {
    [INJECTION_SLOT]: InjectionToken;
};

/**
 * An injection slot.
 */
export type InjectionSlot<P extends object = object> = UnbindedInjectionSlot<P> | BindedInjectionSlot<P>;

/**
 * An injection slot.
 */
export function InjectionSlot({ children }: InjectionSlotPropsWithToken): React.ReactNode {
    return children;
}
InjectionSlot[INJECTION_SLOT] = INJECTION_TOKEN_PROVIDED_IN_PROPS;
