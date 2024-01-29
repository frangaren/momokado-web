import React, { MutableRefObject, useEffect } from 'react';

const HOVER_SCROLL_THRESHOLD = 32;
const HOVER_SCROLL_SPEED = 1;
const HOVER_MOMENTUM_BUILDUP = 0.3;
const HOVER_SCROLL_INTERVAL = 100;

export function useHoverScroll<T extends HTMLElement>(): MutableRefObject<T | null> {
    const ref = React.useRef<T | null>(null);
    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const scrollDirection = { x: 0, y: 0 };
        const scrollMomentum = { x: 0, y: 0 };
        let scrollInterval: number | undefined;

        function scroll(): void {
            scrollMomentum.x =
                (1 - HOVER_MOMENTUM_BUILDUP) * scrollMomentum.x +
                HOVER_MOMENTUM_BUILDUP * ((scrollDirection.x * HOVER_SCROLL_SPEED * 1000) / HOVER_SCROLL_INTERVAL);
            scrollMomentum.y =
                (1 - HOVER_MOMENTUM_BUILDUP) * scrollMomentum.y +
                (HOVER_MOMENTUM_BUILDUP * (scrollDirection.x * HOVER_SCROLL_SPEED * 1000)) / HOVER_SCROLL_INTERVAL;
            element!.scrollBy({
                left: scrollMomentum.x,
                top: scrollMomentum.y,
                behavior: 'smooth',
            });
            if (scrollMomentum.x === 0 && scrollMomentum.y === 0) {
                stopScrollInterval();
            }
        }

        function startScrollInterval(): void {
            if (scrollInterval === undefined) {
                scrollInterval = window.setInterval(scroll, HOVER_SCROLL_INTERVAL);
            }
        }

        function stopScrollInterval(): void {
            if (scrollInterval !== undefined) {
                window.clearInterval(scrollInterval);
                scrollInterval = undefined;
            }
        }

        function updateScrollDirection(event: MouseEvent): void {
            const bbox = element!.getBoundingClientRect();
            const left = event.clientX - bbox.left;
            const top = event.clientY - bbox.top;
            const right = bbox.right - event.clientX;
            const bottom = bbox.bottom - event.clientY;
            console.log(event.clientX, event.clientY, bbox, left, top, right, bottom);

            if (left <= HOVER_SCROLL_THRESHOLD && right > HOVER_SCROLL_THRESHOLD) scrollDirection.x = -1;
            else if (right <= HOVER_SCROLL_THRESHOLD && left > HOVER_SCROLL_THRESHOLD) scrollDirection.x = 1;
            else scrollDirection.x = 0;

            if (top <= HOVER_SCROLL_THRESHOLD && bottom > HOVER_SCROLL_THRESHOLD) scrollDirection.y = -1;
            else if (bottom <= HOVER_SCROLL_THRESHOLD && top > HOVER_SCROLL_THRESHOLD) scrollDirection.y = 1;
            else scrollDirection.y = 0;

            if (scrollDirection.x !== scrollMomentum.x || scrollDirection.y !== scrollMomentum.y) {
                startScrollInterval();
            }
        }

        function onMouseEnter(event: MouseEvent): void {
            updateScrollDirection(event);
        }

        function onMouseMove(event: MouseEvent): void {
            updateScrollDirection(event);
        }

        function onMouseLeave(): void {
            scrollDirection.x = 0;
            scrollDirection.y = 0;
        }

        element.addEventListener('mouseenter', onMouseEnter);
        element.addEventListener('mousemove', onMouseMove);
        element.addEventListener('mouseleave', onMouseLeave);
        return () => {
            element.removeEventListener('mouseenter', onMouseEnter);
            element.removeEventListener('mouseover', onMouseMove);
            element.removeEventListener('mouseleave', onMouseLeave);
            stopScrollInterval();
        };
    }, []);
    return ref;
}
