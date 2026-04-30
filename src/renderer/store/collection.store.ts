import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { Collection, HttpRequest } from '@/shared/types'

interface CollectionState {
  collections: Collection[]
  requests: HttpRequest[]
  selectedCollectionId: string | null
  selectedRequestId: string | null
  loading: boolean

  loadCollections: () => Promise<void>
  loadRequests: () => Promise<void>
  createCollection: (name: string) => Promise<void>
  deleteCollection: (id: string) => Promise<void>
  createRequest: (name: string, collectionId?: string) => Promise<void>
  selectRequest: (id: string) => void
}

export const useCollectionStore = create<CollectionState>()(
  immer((set, get) => ({
    collections: [],
    requests: [],
    selectedCollectionId: null,
    selectedRequestId: null,
    loading: false,

    loadCollections: async () => {
      set({ loading: true })
      const collections = await window.api.collections.findAll()
      set({ collections, loading: false })
    },

    loadRequests: async () => {
      set({ loading: true })
      const requests = await window.api.requests.findAll()
      set({ requests, loading: false })
    },

    createCollection: async name => {
      const collection = await window.api.collections.create({ name })
      set(state => {
        state.collections.push(collection)
      })
    },

    deleteCollection: async id => {
      await window.api.collections.delete(id)
      set(state => {
        state.collections = state.collections.filter(c => c.id !== id)
        if (state.selectedCollectionId === id) {
          state.selectedCollectionId = null
        }
      })
    },

    createRequest: async (name, collectionId) => {
      const request = await window.api.requests.create({
        collectionId,
        name,
        method: 'GET',
        url: '',
        headers: [],
        bodyType: 'none'
      })
      set(state => {
        state.requests.push(request)
      })
    },

    selectRequest: id => {
      set({ selectedRequestId: id })
    }
  }))
)
