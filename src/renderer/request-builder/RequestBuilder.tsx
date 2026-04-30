import { useRequestStore } from '@/renderer/store/request.store'
import { Button } from '@/renderer/components/ui/button'

const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] as const

export function RequestBuilder() {
  const { currentRequest, loading, setMethod, setUrl, sendRequest } = useRequestStore()

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex gap-2">
        <select
          value={currentRequest.method}
          onChange={e => setMethod(e.target.value as (typeof methods)[number])}
          className="px-3 py-2 border rounded-md bg-background"
        >
          {methods.map(method => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={currentRequest.url}
          onChange={e => setUrl(e.target.value)}
          placeholder="Enter URL..."
          className="flex-1 px-3 py-2 border rounded-md bg-background"
        />

        <Button onClick={sendRequest} disabled={loading}>
          {loading ? 'Sending...' : 'Send'}
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        <p>Method: {currentRequest.method}</p>
        <p>URL: {currentRequest.url || '(empty)'}</p>
      </div>
    </div>
  )
}
