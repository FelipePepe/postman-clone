export interface HttpHeader {
  key: string
  value: string
  enabled: boolean
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS'

export type BodyType = 'none' | 'json' | 'form-urlencoded' | 'raw'

export interface HttpRequest {
  id: string
  collectionId?: string
  name: string
  method: HttpMethod
  url: string
  headers: HttpHeader[]
  bodyType: BodyType
  bodyJson?: string
  bodyRaw?: string
  createdAt: Date
  updatedAt: Date
}

export interface HttpResponse {
  status: number
  statusText: string
  headers: Record<string, string>
  body: string
  duration: number
  size: number
}

export interface Collection {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface Environment {
  id: string
  name: string
  variables: EnvironmentVariable[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface EnvironmentVariable {
  key: string
  value: string
  enabled: boolean
}

export interface HistoryEntry {
  id: string
  requestSnapshot: HttpRequest
  responseSnapshot: HttpResponse
  executedAt: Date
}
