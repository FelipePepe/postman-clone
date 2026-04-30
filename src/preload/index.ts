import { contextBridge, ipcRenderer } from 'electron'
import type { HttpRequest, HttpResponse, Collection } from '@/shared/types'

const api = {
  http: {
    send: (request: HttpRequest): Promise<HttpResponse> => ipcRenderer.invoke('http:send', request)
  },
  requests: {
    findAll: (): Promise<HttpRequest[]> => ipcRenderer.invoke('requests:findAll'),
    findById: (id: string): Promise<HttpRequest | undefined> =>
      ipcRenderer.invoke('requests:findById', id),
    create: (data: Omit<HttpRequest, 'id' | 'createdAt' | 'updatedAt'>): Promise<HttpRequest> =>
      ipcRenderer.invoke('requests:create', data),
    update: (id: string, data: Partial<HttpRequest>): Promise<HttpRequest | undefined> =>
      ipcRenderer.invoke('requests:update', id, data),
    delete: (id: string): Promise<void> => ipcRenderer.invoke('requests:delete', id)
  },
  collections: {
    findAll: (): Promise<Collection[]> => ipcRenderer.invoke('collections:findAll'),
    findById: (id: string): Promise<Collection | undefined> =>
      ipcRenderer.invoke('collections:findById', id),
    create: (data: Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>): Promise<Collection> =>
      ipcRenderer.invoke('collections:create', data),
    update: (id: string, data: Partial<Collection>): Promise<Collection | undefined> =>
      ipcRenderer.invoke('collections:update', id, data),
    delete: (id: string): Promise<void> => ipcRenderer.invoke('collections:delete', id)
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-expect-error - Legacy fallback
  window.api = api
}

declare global {
  interface Window {
    api: typeof api
  }
}
