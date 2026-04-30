import { ipcMain } from 'electron'
import { RequestRepository, CollectionRepository } from '../repositories'
import { HttpClientService } from '../services/http-client.service'
import type { HttpRequest, Collection } from '@/shared/types'

const requestRepo = new RequestRepository()
const collectionRepo = new CollectionRepository()
const httpClient = new HttpClientService()

export function registerIpcHandlers() {
  ipcMain.handle('http:send', async (_event, request: HttpRequest) => {
    try {
      return await httpClient.sendRequest(request)
    } catch (error) {
      throw error
    }
  })

  ipcMain.handle('requests:findAll', async () => {
    return await requestRepo.findAll()
  })

  ipcMain.handle('requests:findById', async (_event, id: string) => {
    return await requestRepo.findById(id)
  })

  ipcMain.handle(
    'requests:create',
    async (_event, data: Omit<HttpRequest, 'id' | 'createdAt' | 'updatedAt'>) => {
      return await requestRepo.create(data)
    }
  )

  ipcMain.handle('requests:update', async (_event, id: string, data: Partial<HttpRequest>) => {
    return await requestRepo.update(id, data)
  })

  ipcMain.handle('requests:delete', async (_event, id: string) => {
    await requestRepo.delete(id)
  })

  ipcMain.handle('collections:findAll', async () => {
    return await collectionRepo.findAll()
  })

  ipcMain.handle('collections:findById', async (_event, id: string) => {
    return await collectionRepo.findById(id)
  })

  ipcMain.handle(
    'collections:create',
    async (_event, data: Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>) => {
      return await collectionRepo.create(data)
    }
  )

  ipcMain.handle('collections:update', async (_event, id: string, data: Partial<Collection>) => {
    return await collectionRepo.update(id, data)
  })

  ipcMain.handle('collections:delete', async (_event, id: string) => {
    await collectionRepo.delete(id)
  })
}
