import { Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { Link, useNavigate } from "react-router";
import { auth } from "../../auth.tsx";

export default function Login() {
    const navigate = useNavigate();

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            email: '',
            password: ''
        },
        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
            password: (value) => (value.length > 0 ? null : 'Password required'),
        },
    });

    const handleSubmit = async () => {
        auth.login("fake-token");
        navigate("/dashboard", { replace: true });
    };

    return (
        <Container size={420} my={80}>
            <Title ta="center">Welcome back</Title>
            <Text c="dimmed" size="sm" ta="center" mt={5}>
                No account yet?{" "}
                <Anchor component={Link} to="/register" size="sm">
                    Create an account
                </Anchor>
            </Text>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            withAsterisk
                            label="Email"
                            placeholder="your@email.com"
                            key={form.key('email')}
                            {...form.getInputProps('email')}
                        />
                        <PasswordInput
                            withAsterisk
                            label="Password"
                            placeholder="Your password"
                            key={form.key('password')}
                            {...form.getInputProps('password')}
                        />
                        <Button type="submit" fullWidth mt="sm">
                            Sign in
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
