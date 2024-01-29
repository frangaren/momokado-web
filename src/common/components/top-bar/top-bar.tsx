import avatar from '@momokado/assets/avatar.svg';
import { Bar } from '@momokado/common/components/bar/bar';
import { Logo } from '@momokado/common/components/logo/logo';
import '@momokado/common/components/top-bar/top-bar.css';
import { CaretDownIcon } from '@radix-ui/react-icons';
import { Button, DropdownMenu, Flex } from '@radix-ui/themes';
import { useCallback } from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the top bar.
 */
export interface TopBarProps {
    /**
     * Should show the sign in button?
     */
    withSignIn?: boolean;

    /**
     * Should show the sign out button?
     */
    withSignUp?: boolean;

    /**
     * Should show the settings button?
     */
    withSettings?: boolean;

    /**
     * Should hide the logo?
     */
    withoutLogo?: boolean;

    /**
     * On sign out event.
     */
    onSignOut?: () => void;
}

/**
 * The top bar of the application.
 */
export function TopBar({
    withSignIn = false,
    withSignUp = false,
    withSettings = false,
    withoutLogo = false,
    onSignOut,
}: TopBarProps): React.ReactNode {
    const doSignOut = useCallback(() => onSignOut?.(), [onSignOut]);
    return (
        <Bar
            direction={{
                initial: 'column',
                sm: 'row',
            }}
            gap={{
                initial: '5',
                sm: '2',
            }}
            my="9"
        >
            {!withoutLogo && <Logo />}
            <Bar.End>
                <Flex
                    direction="row"
                    gap="2"
                >
                    {withSignIn && (
                        <Button
                            variant="soft"
                            asChild
                        >
                            <Link to="/sign-in">Sign In</Link>
                        </Button>
                    )}
                    {withSignUp && (
                        <Button asChild>
                            <Link to="/sign-up">Sign Up</Link>
                        </Button>
                    )}
                    {withSettings && (
                        <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                                <Button
                                    className="top-bar__settings-button"
                                    variant="ghost"
                                >
                                    <img
                                        src={avatar}
                                        alt="profile avatar"
                                        className="top-bar__settings-avatar"
                                    />
                                    <CaretDownIcon />
                                </Button>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                                <DropdownMenu.Item asChild>
                                    <Link to="/change-email">Change email</Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item asChild>
                                    <Link to="/change-password">Change password</Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Separator />
                                <DropdownMenu.Item onClick={doSignOut}>Sign out</DropdownMenu.Item>
                            </DropdownMenu.Content>
                            <DropdownMenu.Separator />
                        </DropdownMenu.Root>
                    )}
                </Flex>
            </Bar.End>
        </Bar>
    );
}
