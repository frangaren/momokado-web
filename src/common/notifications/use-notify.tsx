import { NotificationContext, NotificationContextData } from '@momokado/common/notifications/notification.context';
import { useContext } from 'react';

/**
 * Gets the notification function.
 */
export function useNotify(): NotificationContextData['notify'] {
    const { notify } = useContext(NotificationContext)!;
    return notify;
}
