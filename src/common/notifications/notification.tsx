import '@momokado/common/notifications/notification.css';
import { CheckCircledIcon, CrossCircledIcon, InfoCircledIcon } from '@radix-ui/react-icons';
import { Box, Callout } from '@radix-ui/themes';

export type NotificationType = 'success' | 'info' | 'error';

/**
 * The props of a notification.
 */
export interface NotificationProps {
    /**
     * Is it visible?
     */
    visible?: boolean;

    /**
     * The type of notification
     */
    type?: NotificationType;

    /**
     * The text of the notification
     */
    text?: string;
}

/**
 * Notification color by type.
 */
const COLORS_BY_TYPE: Record<NotificationType, 'green' | 'blue' | 'red'> = {
    success: 'green',
    info: 'blue',
    error: 'red',
};

/**
 * Notification icon by type.
 */
const ICONS_BY_TYPE: Record<NotificationType, () => React.ReactNode> = {
    success: () => <CheckCircledIcon />,
    info: () => <InfoCircledIcon />,
    error: () => <CrossCircledIcon />,
};

/**
 * A notification.
 */
export function Notification({ visible = false, type = 'info', text = '' }: NotificationProps): React.ReactNode {
    const color = COLORS_BY_TYPE[type];
    const icon = ICONS_BY_TYPE[type]();
    return (
        <Box
            position="fixed"
            bottom="0"
            style={{
                height: 'fit-content',
                width: 'var(--container-1)',
                left: 'calc(50% - var(--container-1) / 2)',
                top: 'var(--space-5)',
                zIndex: 1000,
            }}
            className={`notification ${visible ? 'notification--visible' : ''}`}
        >
            <Callout.Root
                color={color}
                style={{ backgroundColor: 'var(--accent-3)' }}
            >
                <Callout.Icon>{icon}</Callout.Icon>
                <Callout.Text>{text}</Callout.Text>
            </Callout.Root>
        </Box>
    );
}
