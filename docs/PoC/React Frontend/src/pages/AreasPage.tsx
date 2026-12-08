import {
  ActionIcon, AppShell, Button, Chip, Group, SimpleGrid, Skeleton, Stack, Text, TextInput, Title, Tooltip,
  useMantineColorScheme,
} from '@mantine/core'
import { useDebouncedValue, useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconMoon, IconPlus, IconSearch, IconSun } from '@tabler/icons-react'
import { useEffect, useMemo, useState } from 'react'
import { INITIAL_AREAS, SERVICES } from '../api/mock'
import { AreaCard } from '../components/AreaCard'
import { CreateAreaModal } from '../components/CreateAreaModal'
import type { Area } from '../types/area'

export function AreasPage() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const [opened, { open, close }] = useDisclosure(false)

  // Mocked AREAs, loaded with a fake delay to show the skeleton state.
  const [areas, setAreas] = useState<Area[] | null>(null)
  useEffect(() => {
    const t = setTimeout(() => setAreas(INITIAL_AREAS), 800)
    return () => clearTimeout(t)
  }, [])

  const [search, setSearch] = useState('')
  const [debounced] = useDebouncedValue(search, 200)
  const [serviceFilter, setServiceFilter] = useState<string[]>([])

  const visible = useMemo(
    () =>
      (areas ?? []).filter((a) => {
        const matchesSearch = a.name.toLowerCase().includes(debounced.toLowerCase())
        const matchesService =
          serviceFilter.length === 0 ||
          serviceFilter.includes(a.action.service) ||
          serviceFilter.includes(a.reaction.service)
        return matchesSearch && matchesService
      }),
    [areas, debounced, serviceFilter],
  )

  const toggle = (id: number) =>
    setAreas((prev) => prev?.map((a) => (a.id === id ? { ...a, active: !a.active } : a)) ?? prev)

  const remove = (id: number) => {
    setAreas((prev) => prev?.filter((a) => a.id !== id) ?? prev)
    notifications.show({ color: 'green', message: 'AREA deleted' })
  }

  const create = (area: Omit<Area, 'id' | 'active'>) => {
    setAreas((prev) => [...(prev ?? []), { ...area, id: Date.now(), active: true }])
    notifications.show({ color: 'green', message: 'AREA created' })
  }

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={3}>AREA</Title>
          <Tooltip label="Toggle theme">
            <ActionIcon variant="default" onClick={toggleColorScheme} aria-label="Toggle theme">
              {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </ActionIcon>
          </Tooltip>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Stack maw={1100} mx="auto">
          <Group justify="space-between">
            <Title order={2}>My AREAs</Title>
            <Button leftSection={<IconPlus size={16} />} onClick={open}>New AREA</Button>
          </Group>

          <TextInput
            placeholder="Search an AREA"
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
          />
          <Chip.Group multiple value={serviceFilter} onChange={setServiceFilter}>
            <Group gap="xs">
              {SERVICES.map((s) => (
                <Chip key={s.id} value={s.id} color={s.color} size="sm">{s.name}</Chip>
              ))}
            </Group>
          </Chip.Group>

          {areas === null ? (
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
              {[1, 2, 3].map((i) => <Skeleton key={i} h={150} radius="md" />)}
            </SimpleGrid>
          ) : visible.length === 0 ? (
            <Stack align="center" py="xl" gap="xs">
              <Text c="dimmed">{areas.length === 0 ? 'No AREA yet' : 'No AREA matches your filters'}</Text>
              {areas.length === 0 && <Button variant="light" onClick={open}>Create my first AREA</Button>}
            </Stack>
          ) : (
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
              {visible.map((a) => <AreaCard key={a.id} area={a} onToggle={toggle} onDelete={remove} />)}
            </SimpleGrid>
          )}
        </Stack>
      </AppShell.Main>

      <CreateAreaModal opened={opened} onClose={close} onCreate={create} />
    </AppShell>
  )
}
