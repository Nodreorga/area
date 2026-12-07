export type ServiceId = 'gmail' | 'discord' | 'github' | 'weather'

export interface Service {
  id: ServiceId
  name: string
  color: string
  actions: string[]
  reactions: string[]
}

export interface Area {
  id: number
  name: string
  action: { service: ServiceId; type: string; param: string }
  reaction: { service: ServiceId; type: string; param: string }
  active: boolean
}
