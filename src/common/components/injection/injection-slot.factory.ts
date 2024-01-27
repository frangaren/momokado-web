import {
    BindedInjectionSlot,
    INJECTION_SLOT,
    InjectionSlotProps,
    InjectionToken,
} from '@momokado/common/components/injection/injection-slot';
import React from 'react';

/**
 * The options for the {@link createInjectionSlot} function.
 */
export interface CreateInjectionSlotOptions {
    /**
     * Should the content of the injection slot be rendered?
     */
    passthrough: boolean;

    /**
     * The name of the component (this is the name that will appear on Storybook).
     */
    name?: string;
}

/**
 * Default values for the options for the {@link createInjectionSlot} function.
 */
export const DEFAULT_CREATE_INJECTION_SLOT_OPTIONS: CreateInjectionSlotOptions = {
    passthrough: true,
    name: undefined,
};

/**
 * Creates an injection slot.
 * @param token The token to inject.
 * @param options Injection slot creation option.
 * @returns A new injection slot.
 */
export function createInjectionSlot<Props extends InjectionSlotProps = InjectionSlotProps>(
    token: InjectionToken,
    options?: Partial<CreateInjectionSlotOptions>,
): BindedInjectionSlot<Props> {
    const options_: CreateInjectionSlotOptions = { ...DEFAULT_CREATE_INJECTION_SLOT_OPTIONS, ...options };
    const slotName = options_.name ?? `InjectionSlot token="${token.toString()}"`;
    const { [slotName]: slot } = {
        [slotName]: function ({ children }: Props): React.ReactNode {
            if (options_.passthrough) {
                return children;
            } else {
                return undefined;
            }
        },
    };
    slot![INJECTION_SLOT] = token;
    return slot as BindedInjectionSlot<Props>;
}
