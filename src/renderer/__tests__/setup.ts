import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock window.api for Electron IPC
global.window.api = {
  http: {
    send: vi.fn().mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: {},
      body: '',
      duration: 0,
      size: 0
    })
  },
  requests: {
    findAll: vi.fn().mockResolvedValue([]),
    findById: vi.fn().mockResolvedValue(undefined),
    create: vi.fn().mockResolvedValue({}),
    update: vi.fn().mockResolvedValue({}),
    delete: vi.fn().mockResolvedValue(undefined)
  },
  collections: {
    findAll: vi.fn().mockResolvedValue([]),
    findById: vi.fn().mockResolvedValue(undefined),
    create: vi.fn().mockResolvedValue({}),
    update: vi.fn().mockResolvedValue({}),
    delete: vi.fn().mockResolvedValue(undefined)
  }
}
