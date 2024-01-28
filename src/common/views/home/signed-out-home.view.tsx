import homeArrow from '@momokado/assets/home-arrow.svg';
import homeCards from '@momokado/assets/home-cards.svg';
import homeChip from '@momokado/assets/home-chip.svg';
import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Button, Flex, Link, Text, TextField } from '@radix-ui/themes';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The props for the signed out home view.
 */
export interface SignedOutHomeViewProps {}

/**
 * The signed out home view.
 * @param props The props.
 */
export function SignedOutHomeView(_props: SignedOutHomeViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar
                withSignIn
                withSignUp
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
                <Flex
                    direction="row"
                    justify="center"
                    align="start"
                    gap="3"
                    mt="-4"
                >
                    <img
                        src={homeArrow}
                        alt="arrow pointing the search bar"
                    />
                    <Text
                        color="gray"
                        size="2"
                        style={{ maxWidth: '300px' }}
                        mt="4"
                    >
                        You can search words and kanji using either its meaning, their dictionary form or their phonetic
                        transcription. Try searching <Text color="ruby">peach</Text>,{' '}
                        <Text
                            color="ruby"
                            style={{ wordBreak: 'keep-all' }}
                        >
                            もも
                        </Text>{' '}
                        or <Text color="ruby">桃</Text>.
                    </Text>
                </Flex>
                <Flex
                    direction="row"
                    justify="center"
                    align="center"
                    gap="3"
                >
                    <img
                        src={homeCards}
                        alt="some cards with kanji on them"
                    />
                    <Text
                        color="gray"
                        size="2"
                        style={{ maxWidth: '300px' }}
                    >
                        Also, you can{' '}
                        <Link
                            color="ruby"
                            asChild
                        >
                            <RouterLink to="/sign-up">sign up</RouterLink>
                        </Link>{' '}
                        to save words and kanji in collections called decks. Mimic the lessons on your study book,
                        classify them by topics, save them by manga... Everything is possible!
                    </Text>
                </Flex>
                <Flex
                    direction="row"
                    justify="center"
                    align="center"
                    gap="3"
                >
                    <img
                        src={homeChip}
                        alt="a chip with Momokado icon in it"
                    />
                    <Text
                        color="gray"
                        size="2"
                        style={{ maxWidth: '300px' }}
                    >
                        Furthermore, you can take advantage of our AI-powered spaced repetition studying algorithm.
                        Improve your Japanese with less effort in less time.
                    </Text>
                </Flex>
                <Flex
                    align="center"
                    justify="center"
                >
                    <Button
                        size="4"
                        asChild
                    >
                        <RouterLink to="/sign-up">Sign up for free</RouterLink>
                    </Button>
                </Flex>
            </Flex>
        </AppContainer>
    );
}
