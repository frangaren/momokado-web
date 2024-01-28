import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the recovery complete view.
 */
export interface RecoveryCompleteViewProps {
    /**
     * The email of the account being recovered.
     */
    email: string;
}

/**
 * The recovery complete view.
 */
export function RecoveryCompleteView({ email = '' }: RecoveryCompleteViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>Recovery complete!</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    You have successfully recovered your account, <Text color="ruby">{email}</Text>. Now, you can use
                    the password you have just set up to sign in. Use the button below to do it now!
                </Text>
                <Bar direction="row">
                    <Bar.Center>
                        <Button asChild>
                            <Link
                                to="/sign-in"
                                state={{ email: email }}
                            >
                                Go to sign in
                            </Link>
                        </Button>
                    </Bar.Center>
                </Bar>
            </Flex>
        </AppContainer>
    );
}
