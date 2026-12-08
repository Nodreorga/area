import { AppShell, NavLink } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Header } from "./Header.tsx";
import { Outlet } from "react-router";

export function AppLayout() {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            header={{ height: 60}}
            navbar={{width: 250, breakpoint: 'sm', collapsed: {mobile: !opened},}}
            padding="md"
        >
            <AppShell.Header>
                <Header opened={opened} toggle={toggle}/>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <NavLink label="Dashboard" active />
                <NavLink label="Profile" active />
                <NavLink label="Settings" active />
            </AppShell.Navbar>

            <AppShell.Main>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    )
}