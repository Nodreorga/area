import type { Area, Service } from '../types/area'

// Standalone POC: services and AREAs are mocked, no backend required.
export const SERVICES: Service[] = [
  { id: 'gmail', name: 'Gmail', color: 'red', actions: ['Mail received'], reactions: ['Send a mail'] },
  { id: 'discord', name: 'Discord', color: 'indigo', actions: ['Message received'], reactions: ['Send a message'] },
  { id: 'github', name: 'GitHub', color: 'dark', actions: ['New push', 'New issue'], reactions: ['Create an issue'] },
  { id: 'weather', name: 'Weather', color: 'cyan', actions: ['Rain forecast'], reactions: [] },
]

export const INITIAL_AREAS: Area[] = [
  {
    id: 1,
    name: 'Invoices → Discord',
    action: { service: 'gmail', type: 'Mail received', param: 'invoice' },
    reaction: { service: 'discord', type: 'Send a message', param: '#accounting' },
    active: true,
  },
  {
    id: 2,
    name: 'Rain → mail',
    action: { service: 'weather', type: 'Rain forecast', param: 'Rennes' },
    reaction: { service: 'gmail', type: 'Send a mail', param: 'me@example.com' },
    active: false,
  },
]

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id)
