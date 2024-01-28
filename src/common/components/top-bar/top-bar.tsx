import { Bar } from '@momokado/common/components/bar/bar';
import { Logo } from '@momokado/common/components/logo/logo';
import { Button, Flex } from '@radix-ui/themes';
import { Link } from 'react-router-dom';

/**
 * The props for the top bar.
 */
export interface TopBarProps {
    /**
     * Should show the sign in button?
     */
    showSignIn?: boolean;

    /**
     * Should show the sign out button?
     */
    showSignUp?: boolean;

    /**
     * Should show the sign out button?
     */
    showSignOut?: boolean;

    /**
     * Should hide the logo?
     */
    hideLogo?: boolean;
}

/**
 * The top bar of the application.
 */
export function TopBar({
    showSignIn = false,
    showSignOut = false,
    showSignUp = false,
    hideLogo = false,
}: TopBarProps): React.ReactNode {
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
            {!hideLogo && <Logo />}
            <Bar.End>
                <Flex
                    direction="row"
                    gap="2"
                >
                    {showSignIn && (
                        <Button
                            variant="soft"
                            asChild
                        >
                            <Link to="/sign-in">Sign In</Link>
                        </Button>
                    )}
                    {showSignUp && (
                        <Button asChild>
                            <Link to="/sign-up">Sign Up</Link>
                        </Button>
                    )}
                    {showSignOut && <Button variant="soft">Sign Out</Button>}
                </Flex>
            </Bar.End>
        </Bar>
    );
}
