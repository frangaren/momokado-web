import { Bar } from '@momokado/common/components/bar/bar';
import { EnvelopeClosedIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Link, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for the verification failure view.
 */
export interface VerificationFailureViewProps {}

/**
 * The verification failure view.
 */
export function VerificationFailureView({}: VerificationFailureViewProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="5"
        >
            <Heading>しまった！</Heading>
            <Text style={{ textAlign: 'justify' }}>
                Oh no! There was a problem verifying your account, please contact support at{' '}
                <Link href="mailto:support@momokado.com">support@momokado.com</Link> and we will work towards fixing it.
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
    );
}
