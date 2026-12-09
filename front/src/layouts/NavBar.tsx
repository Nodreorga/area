import {AppShell, NavLink} from "@mantine/core"
import { Link, useLocation } from "react-router";
import { useTranslation } from "react-i18next";

export function NavBar() {
    const { pathname } = useLocation();
    const { t } = useTranslation()

    return (
        <>
            <AppShell.Section grow>
                <NavLink component={Link} to="/dashboard" label={t('sidebar.dashboard')} active={pathname === "/dashboard"} />
                <NavLink component={Link} to="/services" label={t('sidebar.services')} active={pathname === "/services"} />
                <NavLink component={Link} to="/workflows" label={t('sidebar.workflows')} active={pathname === "/workflows"} />
            </AppShell.Section>
            <AppShell.Section>
                <NavLink component={Link} to="/settings" label={t('sidebar.settings')} active={pathname === "/settings"} />
            </AppShell.Section>
        </>
    );
}