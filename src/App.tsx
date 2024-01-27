import logo from '@momokado/assets/logo.svg';
import { Button, Flex, Text, TextField } from '@radix-ui/themes';
import { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    return (
        <Flex
            position="fixed"
            top="0"
            right="0"
            bottom="0"
            left="0"
            align="center"
            justify="center"
        >
            <Flex
                direction="column"
                gap="4"
                my="auto"
            >
                <Flex
                    direction="row"
                    justify="center"
                    mb="5"
                >
                    <img
                        src={logo}
                        alt="logo"
                    />
                </Flex>
                <Flex
                    direction="column"
                    gap="1"
                >
                    <Text
                        as="label"
                        weight="medium"
                    >
                        Email
                    </Text>
                    <TextField.Input
                        placeholder="Enter your email"
                        type="email"
                    />
                </Flex>
                <Flex
                    direction="column"
                    gap="1"
                >
                    <Text
                        as="label"
                        weight="medium"
                    >
                        Password
                    </Text>
                    <TextField.Input
                        placeholder="Enter your email"
                        type="password"
                    />
                </Flex>
                <Button
                    mt="5"
                    onClick={() => setCount(count => count + 1)}
                >
                    count is {count}
                </Button>
            </Flex>
        </Flex>
    );
}

export default App;
