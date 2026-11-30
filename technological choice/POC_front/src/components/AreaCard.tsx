import { ActionIcon, Badge, Card, Group, Switch, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { IconArrowRight, IconTrash } from '@tabler/icons-react'
import { serviceById } from '../api/mock'
import type { Area } from '../types/area'

interface Props {
  area: Area
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function AreaCard({ area, onToggle, onDelete }: Props) {
  const action = serviceById(area.action.service)
  const reaction = serviceById(area.reaction.service)

  const confirmDelete = () =>
    modals.openConfirmModal({
      title: 'Delete this AREA?',
      // User content is rendered as text: React escapes it (no XSS via AREA names).
      children: <Text size="sm">“{area.name}” will be permanently deleted.</Text>,
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => onDelete(area.id),
    })

  return (
    <Card withBorder radius="md" padding="lg" opacity={area.active ? 1 : 0.6}>
      <Group justify="space-between" mb="xs">
        <Group gap={6}>
          <Badge color={action?.color} variant="light">{action?.name}</Badge>
          <IconArrowRight size={16} />
          <Badge color={reaction?.color} variant="light">{reaction?.name}</Badge>
        </Group>
        <Switch
          checked={area.active}
          onChange={() => onToggle(area.id)}
          aria-label={area.active ? 'Disable AREA' : 'Enable AREA'}
        />
      </Group>

      <Text fw={600}>{area.name}</Text>
      <Text size="sm" c="dimmed" mt={4}>
        When <b>{area.action.type}</b> ({area.action.param}) → <b>{area.reaction.type}</b> ({area.reaction.param})
      </Text>

      <Group justify="flex-end" mt="md">
        <Tooltip label="Delete">
          <ActionIcon variant="subtle" color="red" onClick={confirmDelete} aria-label="Delete AREA">
            <IconTrash size={18} />
          </ActionIcon>
        </Tooltip>
      </Group>
    </Card>
  )
}
