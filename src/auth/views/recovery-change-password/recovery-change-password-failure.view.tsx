import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { EnvelopeClosedIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Link, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the recovery change password failure view.
 */
export interface RecoveryChangePasswordFailureViewProps {}

/**
 * The recovery change password failure view.
 */
export function RecoveryChangePasswordFailureView(_props: RecoveryChangePasswordFailureViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>しまった！</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    Oh no! There was a problem recovering your password, please contact support at{' '}
                    <Link href="mailto:support@momokado.com">support@momokado.com</Link> and we will work towards fixing
                    it.
                </Text>
                <Bar direction="row">
                    <Bar.Center>
                        <Button asChild>
                            <a href="mailto:support@momokado.com">
                                <EnvelopeClosedIcon />
                                Contact support
                            </a>
                        </Button>
                    </Bar.Center>
                </Bar>
            </Flex>
        </AppContainer>
    );
}
