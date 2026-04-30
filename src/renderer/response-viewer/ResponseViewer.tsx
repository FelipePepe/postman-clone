import { useRequestStore } from '@/renderer/store/request.store'

export function ResponseViewer() {
  const { response, error, loading } = useRequestStore()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 border rounded-md">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 border rounded-md bg-destructive/10 text-destructive">
        <p className="font-semibold">Error:</p>
        <p>{error}</p>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="flex items-center justify-center h-64 border rounded-md">
        <p className="text-muted-foreground">No response yet. Send a request to see the result.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 p-4 border rounded-md">
      <div className="flex items-center gap-4">
        <span
          className={`px-3 py-1 rounded-md text-sm font-semibold ${
            response.status >= 200 && response.status < 300
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {response.status} {response.statusText}
        </span>
        <span className="text-sm text-muted-foreground">
          Time: {response.duration.toFixed(0)}ms
        </span>
        <span className="text-sm text-muted-foreground">Size: {response.size} bytes</span>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-2">Response Body:</h3>
        <pre className="p-4 bg-muted rounded-md overflow-auto max-h-96 text-sm">
          {response.body}
        </pre>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-2">Response Headers:</h3>
        <div className="space-y-1 text-sm">
          {Object.entries(response.headers).map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <span className="font-medium">{key}:</span>
              <span className="text-muted-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
