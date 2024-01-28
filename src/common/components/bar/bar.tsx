import { SlottedComponentProps } from '@momokado/common/components/injection/injection-slot';
import { createInjectionSlot } from '@momokado/common/components/injection/injection-slot.factory';
import { useInjectionSlots } from '@momokado/common/components/injection/use-injection-slots';
import { Flex, LayoutProps, MarginProps, Responsive } from '@radix-ui/themes';
import React, { HTMLAttributes } from 'react';

/**
 * The props of a bar.
 */
export interface BarProps extends SlottedComponentProps, MarginProps, LayoutProps, HTMLAttributes<HTMLDivElement> {
    direction?: Responsive<'row' | 'column'>;
    gap?: Responsive<'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'>;
    align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch';
}

/**
 * A bar that can have components at its center, its start or its end.
 */
export function Bar({ direction = 'row', gap, align = 'center', children, ...props }: BarProps): React.ReactNode {
    const { [BAR_START_TOKEN]: start, [BAR_END_TOKEN]: end } = useInjectionSlots(children);
    return (
        <Flex
            direction={direction}
            gap={gap}
            align="stretch"
            style={{ overflow: 'auto' }}
            {...props}
        >
            <Flex
                direction={direction}
                gap={gap}
                align={align}
                justify="start"
                style={{ flex: 1 }}
            >
                {start}
            </Flex>
            <Flex
                direction={direction}
                gap={gap}
                align={align}
                justify="center"
            >
                {children}
            </Flex>
            <Flex
                direction={direction}
                gap={gap}
                align={align}
                justify="end"
                style={{ flex: 1 }}
            >
                {end}
            </Flex>
        </Flex>
    );
}

/**
 * The token for injecting some component at the start of the bar.
 */
const BAR_START_TOKEN = Symbol('BarStartToken');

/**
 * The start of the bar.
 */
Bar.Start = createInjectionSlot(BAR_START_TOKEN, { name: 'Bar.Start', passthrough: false });

/**
 * The token for injecting some component at the center of the bar.
 */
const BAR_CENTER_TOKEN = Symbol('BarCenterToken');

/**
 * The center of the bar.
 */
Bar.Center = createInjectionSlot(BAR_CENTER_TOKEN, { name: 'Bar.Center', passthrough: true });

/**
 * The token for injecting some component at the end of the bar.
 */
const BAR_END_TOKEN = Symbol('BarEndToken');

/**
 * The end of the bar.
 */
Bar.End = createInjectionSlot(BAR_END_TOKEN, { name: 'Bar.End', passthrough: false });
