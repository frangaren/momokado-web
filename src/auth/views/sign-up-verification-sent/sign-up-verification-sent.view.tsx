import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, HoverCard, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * Props for the sign up verification sent view.
 */
export interface SignUpVerificationSentViewProps {
    /**
     * The email of the account.
     */
    email: string;
}

export function SignUpVerificationSentView({ email }: SignUpVerificationSentViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>Hey! You are almost done!</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    We have sent you a verification email to the account you provided in the step before,{' '}
                    <Text color="ruby">{email}</Text>. Please, check your inbox and follow the instructions in the mail
                    to continue the sign up process. Remember to check the spam box just in case!
                </Text>
                <Bar direction="row">
                    <Bar.End>
                        <HoverCard.Root>
                            <HoverCard.Trigger>
                                <Button disabled>
                                    Continue <ArrowRightIcon />
                                </Button>
                            </HoverCard.Trigger>
                            <HoverCard.Content>
                                <Flex>
                                    <Text
                                        size="2"
                                        style={{ maxWidth: 300 }}
                                    >
                                        Follow the instructions in the mail we have sent you to continue the sign up
                                        proccess.
                                    </Text>
                                </Flex>
                            </HoverCard.Content>
                        </HoverCard.Root>
                    </Bar.End>
                </Bar>
            </Flex>
        </AppContainer>
    );
}
