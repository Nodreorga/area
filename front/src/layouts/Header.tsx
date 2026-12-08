import { Burger, Group, Title, Button } from "@mantine/core";

interface HeaderProps {
    opened: boolean;
    toggle: () => void;
}

export function Header({ opened, toggle }: HeaderProps) {
    return (
        <Group h="100%" px="md" justify="space-between">
            <Group>
                <Burger
                    opened={opened}
                    onClick={toggle}
                    hiddenFrom="sm"
                    size="sm"
                    aria-label="Toggle navigation"
                />
                <Title order={3}>Area</Title>
            </Group>

            <Group gap="sm" visibleFrom="sm">
                <Button component="a" href="/dashboard" variant="subtle">Dashboard</Button>
                <Button component="a" href="/services" variant="subtle">Services</Button>
                <Button component="a" href="/workflows" variant="subtle">Workflows</Button>
                <Button>Sign In</Button>
            </Group>
        </Group>
    );
}