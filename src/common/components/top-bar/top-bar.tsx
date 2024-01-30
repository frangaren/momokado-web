import avatar from '@momokado/assets/avatar.svg';
import { Bar } from '@momokado/common/components/bar/bar';
import { Logo } from '@momokado/common/components/logo/logo';
import '@momokado/common/components/top-bar/top-bar.css';
import { CaretDownIcon } from '@radix-ui/react-icons';
import { Button, DropdownMenu, Flex } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the top bar.
 */
export interface TopBarProps {
    /**
     * Is signed in?
     */
    signedIn?: boolean;

    /**
     * Is signed out?
     */
    signedOut?: boolean;

    /**
     * On sign out event.
     */
    onSignOut?: () => void;
}

/**
 * The top bar of the application.
 */
export function TopBar({ signedIn = false, signedOut = false, onSignOut }: TopBarProps): React.ReactNode {
    const doSignOut = React.useCallback(() => onSignOut?.(), [onSignOut]);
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
            <Logo />
            <Bar.End>
                <Flex
                    direction="row"
                    gap="2"
                    align="center"
                >
                    {signedOut && (
                        <Button
                            variant="soft"
                            asChild
                        >
                            <Link to="/sign-in">Sign In</Link>
                        </Button>
                    )}
                    {signedOut && (
                        <Button asChild>
                            <Link to="/sign-up">Sign Up</Link>
                        </Button>
                    )}
                    {signedIn && (
                        <Button
                            variant="soft"
                            asChild
                        >
                            <Link to="/my-decks">My decks</Link>
                        </Button>
                    )}
                    {signedIn && (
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
