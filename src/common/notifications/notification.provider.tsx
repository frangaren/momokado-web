import { Notification, NotificationProps } from '@momokado/common/notifications/notification';
import { NotificationContext } from '@momokado/common/notifications/notification.context';
import React from 'react';

/**
 * The duration of notifications.
 */
const NOTIFICATION_DURATION = 5 * 1000;

/**
 * Notification animation time.
 */
const NOTIFICATION_ANIMATION_DURATION = 1000;

/**
 * The props for the notification provider.
 */
export interface NotificationProviderProps {
    /**
     * The children.
     */
    children?: React.ReactNode[] | React.ReactNode | undefined;
}

/**
 * The notification provider.
 */
export function NotificationProvider({ children }: NotificationProviderProps): React.ReactNode {
    const mounted = React.useRef(true);
    const [notification, setNotification] = React.useState<NotificationProps | undefined>(undefined);

    const notify = React.useCallback(newNotification => {
        setNotification({ ...newNotification, visible: false });
        requestAnimationFrame(() => {
            if (mounted.current) {
                setNotification({ ...newNotification, visible: true });
                setTimeout(() => {
                    if (mounted.current) {
                        setNotification({ ...newNotification, visible: false });
                        setTimeout(() => {
                            if (mounted.current) {
                                setNotification(undefined);
                            }
                        }, NOTIFICATION_ANIMATION_DURATION);
                    }
                }, NOTIFICATION_DURATION);
            }
        });
    }, []);

    React.useEffect(() => {
        mounted.current = true;
        () => {
            mounted.current = false;
        };
    }, []);
    return (
        <NotificationContext.Provider value={{ notify }}>
            {notification && (
                <Notification
                    visible={notification.visible}
                    type={notification.type}
                    text={notification.text}
                />
            )}
            {children}
        </NotificationContext.Provider>
    );
}
