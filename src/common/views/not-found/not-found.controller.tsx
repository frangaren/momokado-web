import { DefaultAppSkeletonController } from '@momokado/common/views/default-app-skeleton/default-app-skeleton.controller';
import { NotFoundView } from '@momokado/common/views/not-found/not-found.view';
import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the not found view controller.
 */
export interface NotFoundControllerProps {}

/**
 * The not found view controller.
 */
export function NotFoundController(_props: NotFoundControllerProps): React.ReactNode {
    const { pathname, search, hash } = useLocation();
    const url = useMemo(() => `${window.location.origin}${pathname}${hash}${search}`, [pathname, search, hash]);
    return (
        <DefaultAppSkeletonController>
            <NotFoundView url={url} />
        </DefaultAppSkeletonController>
    );
}
