import { Menu, Button, Text } from '@mantine/core';
import { IconChevronDown, IconCheck } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
];

export function LanguagePicker() {
    const { i18n, t } = useTranslation();

    const currentLang =
        languages.find((l) => l.code === i18n.resolvedLanguage) || languages[0];

    const handleLanguageChange = (code: string) => {
        i18n.changeLanguage(code);
    };

    return (
        <Menu shadow="md" width={180} position="bottom-end">
            <Menu.Target>
                <Button
                    variant="default"
                    leftSection={<Text span>{currentLang.flag}</Text>}
                    rightSection={<IconChevronDown size={14} stroke={1.5} />}
                >
                    {currentLang.code.toUpperCase()}
                </Button>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Label>{t('language_selector.label', 'Langue')}</Menu.Label>

                {languages.map((lang) => (
                    <Menu.Item
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        leftSection={<Text span>{lang.flag}</Text>}
                        rightSection={
                            currentLang.code === lang.code ? <IconCheck size={14} /> : null
                        }
                    >
                        {lang.label}
                    </Menu.Item>
                ))}
            </Menu.Dropdown>
        </Menu>
    );
}
