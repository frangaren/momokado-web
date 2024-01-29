import { NotificationProps } from '@momokado/common/notifications/notification';
import React from 'react';

/**
 * The data of the notification context.
 */
export interface NotificationContextData {
    /**
     * Shows a notification.
     * @param notification The notification to add.
     */
    notify: (notification: Omit<NotificationProps, 'visible'>) => void;
}

/**
 * The notification context.
 */
export const NotificationContext = React.createContext<NotificationContextData | undefined>(undefined);
