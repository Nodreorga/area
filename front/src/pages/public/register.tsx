import { Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { Link } from "react-router";
import { useState } from "react";

export default function Register() {
    const [sent, setSent] = useState(false);
    const [globalError, setGlobalError] = useState<string | null>(null);

    const form = useForm({
        mode: "uncontrolled",
        initialValues: {
            userName: "",
            email: "",
            password: "",
            confirm: "",
        },
        validate: {
            userName: (value) => (value.length > 0 ? null : "UserName required"),
            email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
            password: (value) => (value.length > 0 ? null : "Password required"),
            confirm: (value, values) => (value !== values.password ? "Passwords do not match" : null),
        },
    });

    const handleSubmit = async (values: ReturnType<typeof form.getValues>) => {
        setGlobalError(null);
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            if (err.field) form.setFieldError(err.field, err.message);
            else setGlobalError(err.message ?? "Unknown error");
            return;
        }
        setSent(true);
    };
    
    if (sent)
        return (
            <Container size={420} my={80}>
                <Paper withBorder shadow="md" p={30} radius="md">
                    <Title order={2} ta="center">Check your email</Title>
                    <Text c="dimmed" size="sm" ta="center" mt="md">
                        We sent you a confirmation link. Click it to activate your account.
                    </Text>
                    <Text size="sm" ta="center" mt="lg">
                        <Anchor component={Link} to="/login">Back to login</Anchor>
                    </Text>
                </Paper>
            </Container>
        );

    // Formulaire
    return (
        <Container size={420} my={80}>
            <Title ta="center">Welcome</Title>
            <Text c="dimmed" size="sm" ta="center" mt={5}>
                Already have an account?{" "}
                <Anchor component={Link} to="/login" size="sm">
                    Login to your account
                </Anchor>
            </Text>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            withAsterisk
                            label="UserName"
                            placeholder="your UserName"
                            key={form.key("userName")}
                            {...form.getInputProps("userName")}
                        />
                        <TextInput
                            withAsterisk
                            label="Email"
                            placeholder="your@email.com"
                            key={form.key("email")}
                            {...form.getInputProps("email")}
                        />
                        <PasswordInput
                            withAsterisk
                            label="Password"
                            placeholder="Your password"
                            key={form.key("password")}
                            {...form.getInputProps("password")}
                        />
                        <PasswordInput
                            withAsterisk
                            label="Confirm password"
                            placeholder="Your password again"
                            key={form.key("confirm")}
                            {...form.getInputProps("confirm")}
                        />
                        {globalError && <Alert color="red">{globalError}</Alert>}
                        <Button type="submit" fullWidth mt="sm">
                            Sign up
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}