import { Button, Group, Modal, Select, Stepper, TextInput } from '@mantine/core'
import { hasLength, isNotEmpty, useForm } from '@mantine/form'
import { useState } from 'react'
import { SERVICES, serviceById } from '../api/mock'
import type { Area, ServiceId } from '../types/area'

interface Props {
  opened: boolean
  onClose: () => void
  onCreate: (area: Omit<Area, 'id' | 'active'>) => void
}

const initialValues = {
  name: '',
  actionService: '',
  actionType: '',
  actionParam: '',
  reactionService: '',
  reactionType: '',
  reactionParam: '',
}

// Fields validated at each step of the stepper.
const STEP_FIELDS: (keyof typeof initialValues)[][] = [
  ['actionService', 'actionType', 'actionParam'],
  ['reactionService', 'reactionType', 'reactionParam'],
  ['name'],
]

export function CreateAreaModal({ opened, onClose, onCreate }: Props) {
  const [step, setStep] = useState(0)

  const form = useForm({
    mode: 'controlled',
    initialValues,
    validate: {
      actionService: isNotEmpty('Pick a service'),
      actionType: isNotEmpty('Pick an action'),
      actionParam: hasLength({ min: 3, max: 100 }, '3 to 100 characters'),
      reactionService: isNotEmpty('Pick a service'),
      reactionType: isNotEmpty('Pick a reaction'),
      reactionParam: hasLength({ min: 3, max: 100 }, '3 to 100 characters'),
      name: hasLength({ min: 3, max: 50 }, '3 to 50 characters'),
    },
  })

  const close = () => {
    form.reset()
    setStep(0)
    onClose()
  }

  const next = () => {
    const invalid = STEP_FIELDS[step].map((f) => form.validateField(f).hasError).some(Boolean)
    if (!invalid) setStep((s) => s + 1)
  }

  const submit = () => {
    if (form.validate().hasErrors) return
    const v = form.getValues()
    onCreate({
      name: v.name.trim(),
      action: { service: v.actionService as ServiceId, type: v.actionType, param: v.actionParam.trim() },
      reaction: { service: v.reactionService as ServiceId, type: v.reactionType, param: v.reactionParam.trim() },
    })
    close()
  }

  const v = form.getValues()
  const actionServices = SERVICES.filter((s) => s.actions.length).map((s) => ({ value: s.id, label: s.name }))
  const reactionServices = SERVICES.filter((s) => s.reactions.length).map((s) => ({ value: s.id, label: s.name }))

  return (
    <Modal opened={opened} onClose={close} title="New AREA" size="lg">
      <Stepper active={step} size="sm">
        <Stepper.Step label="Action" description="When…">
          <Select
            label="Service"
            data={actionServices}
            {...form.getInputProps('actionService')}
            onChange={(val) => {
              form.setFieldValue('actionService', val ?? '')
              form.setFieldValue('actionType', '')
            }}
          />
          <Select
            label="Action"
            mt="sm"
            data={serviceById(v.actionService)?.actions ?? []}
            disabled={!v.actionService}
            {...form.getInputProps('actionType')}
          />
          <TextInput label="Parameter" placeholder="e.g. invoice" mt="sm" {...form.getInputProps('actionParam')} />
        </Stepper.Step>

        <Stepper.Step label="Reaction" description="…then">
          <Select
            label="Service"
            data={reactionServices}
            {...form.getInputProps('reactionService')}
            onChange={(val) => {
              form.setFieldValue('reactionService', val ?? '')
              form.setFieldValue('reactionType', '')
            }}
          />
          <Select
            label="Reaction"
            mt="sm"
            data={serviceById(v.reactionService)?.reactions ?? []}
            disabled={!v.reactionService}
            {...form.getInputProps('reactionType')}
          />
          <TextInput label="Parameter" placeholder="e.g. #general" mt="sm" {...form.getInputProps('reactionParam')} />
        </Stepper.Step>

        <Stepper.Step label="Name" description="Save">
          <TextInput label="AREA name" placeholder="Invoices → Discord" {...form.getInputProps('name')} />
        </Stepper.Step>
      </Stepper>

      <Group justify="space-between" mt="xl">
        <Button variant="default" onClick={() => (step === 0 ? close() : setStep((s) => s - 1))}>
          {step === 0 ? 'Cancel' : 'Back'}
        </Button>
        {step < 2 ? <Button onClick={next}>Next</Button> : <Button onClick={submit}>Create</Button>}
      </Group>
    </Modal>
  )
}
