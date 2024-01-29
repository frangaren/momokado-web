import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { useNotify } from '@momokado/common/notifications/use-notify';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Button, Flex, TextField } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the signed in home view.
 */
export interface SignedInHomeViewProps {
    /**
     * The sign out event.
     */
    onSignOut?: () => void;
}

/**
 * The signed in home view.
 * @param props The props.
 */
export function SignedInHomeView({ onSignOut }: SignedInHomeViewProps): React.ReactNode {
    const notify = useNotify();
    return (
        <AppContainer>
            <TopBar
                onSignOut={onSignOut}
                withSettings
            />
            <Flex
                direction="column"
                gap="6"
                align="stretch"
            >
                <Flex
                    direction="row"
                    gap="2"
                >
                    <TextField.Root style={{ flex: 1 }}>
                        <TextField.Slot>
                            <MagnifyingGlassIcon
                                height="16"
                                width="16"
                            />
                        </TextField.Slot>
                        <TextField.Input placeholder="Search in the dictionary..." />
                    </TextField.Root>
                    <Button variant="soft">Search</Button>
                </Flex>
            </Flex>
        </AppContainer>
    );
}
