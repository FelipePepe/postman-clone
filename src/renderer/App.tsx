import { RequestBuilder } from '@/renderer/request-builder/RequestBuilder'
import { ResponseViewer } from '@/renderer/response-viewer/ResponseViewer'
import { Sidebar } from '@/renderer/sidebar/Sidebar'

function App() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="border-b p-4 bg-muted/10">
          <h1 className="text-2xl font-bold">Postman Clone - MVP</h1>
        </div>

        <div className="flex-1 flex flex-col gap-4 p-4 overflow-auto">
          <RequestBuilder />
          <ResponseViewer />
        </div>
      </div>
    </div>
  )
}

export default App
