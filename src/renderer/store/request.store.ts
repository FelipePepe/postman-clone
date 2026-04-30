import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { HttpRequest, HttpResponse } from '@/shared/types'

interface RequestState {
  currentRequest: HttpRequest
  response: HttpResponse | null
  loading: boolean
  error: string | null

  setMethod: (method: HttpRequest['method']) => void
  setUrl: (url: string) => void
  setHeaders: (headers: HttpRequest['headers']) => void
  addHeader: () => void
  updateHeader: (index: number, key: string, value: string, enabled: boolean) => void
  removeHeader: (index: number) => void
  setBodyType: (bodyType: HttpRequest['bodyType']) => void
  setBodyJson: (json: string) => void
  setBodyRaw: (raw: string) => void

  sendRequest: () => Promise<void>
  clearResponse: () => void
}

const createDefaultRequest = (): HttpRequest => ({
  id: crypto.randomUUID(),
  name: 'New Request',
  method: 'GET',
  url: '',
  headers: [],
  bodyType: 'none',
  createdAt: new Date(),
  updatedAt: new Date()
})

export const useRequestStore = create<RequestState>()(
  immer((set, get) => ({
    currentRequest: createDefaultRequest(),
    response: null,
    loading: false,
    error: null,

    setMethod: method =>
      set(state => {
        state.currentRequest.method = method
      }),

    setUrl: url =>
      set(state => {
        state.currentRequest.url = url
      }),

    setHeaders: headers =>
      set(state => {
        state.currentRequest.headers = headers
      }),

    addHeader: () =>
      set(state => {
        state.currentRequest.headers.push({ key: '', value: '', enabled: true })
      }),

    updateHeader: (index, key, value, enabled) =>
      set(state => {
        if (state.currentRequest.headers[index]) {
          state.currentRequest.headers[index] = { key, value, enabled }
        }
      }),

    removeHeader: index =>
      set(state => {
        state.currentRequest.headers.splice(index, 1)
      }),

    setBodyType: bodyType =>
      set(state => {
        state.currentRequest.bodyType = bodyType
      }),

    setBodyJson: json =>
      set(state => {
        state.currentRequest.bodyJson = json
      }),

    setBodyRaw: raw =>
      set(state => {
        state.currentRequest.bodyRaw = raw
      }),

    sendRequest: async () => {
      const { currentRequest } = get()
      set({ loading: true, error: null, response: null })

      try {
        const response = await window.api.http.send(currentRequest)
        set({ response, loading: false })
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    },

    clearResponse: () =>
      set({
        response: null,
        error: null
      })
  }))
)
