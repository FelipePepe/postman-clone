import { useEffect } from 'react'
import { useCollectionStore } from '@/renderer/store/collection.store'
import { Button } from '@/renderer/components/ui/button'

export function Sidebar() {
  const { collections, requests, loadCollections, loadRequests, createCollection, createRequest } =
    useCollectionStore()

  useEffect(() => {
    loadCollections()
    loadRequests()
  }, [loadCollections, loadRequests])

  return (
    <div className="w-64 border-r bg-muted/10 p-4 flex flex-col gap-4">
      <div>
        <h2 className="font-semibold mb-2">Collections</h2>
        <Button size="sm" onClick={() => createCollection('New Collection')} className="w-full">
          + New Collection
        </Button>

        <div className="mt-2 space-y-1">
          {collections.map(collection => (
            <div key={collection.id} className="p-2 rounded-md hover:bg-muted cursor-pointer">
              {collection.name}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Requests</h2>
        <Button size="sm" onClick={() => createRequest('New Request')} className="w-full">
          + New Request
        </Button>

        <div className="mt-2 space-y-1">
          {requests.map(request => (
            <div key={request.id} className="p-2 rounded-md hover:bg-muted cursor-pointer">
              <span className="text-xs font-mono">{request.method}</span> {request.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
