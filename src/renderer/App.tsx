import { Button } from '@/renderer/components/ui/button'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold">Postman Clone</h1>
        <p className="text-muted-foreground mt-2">HTTP Client MVP</p>
        <Button className="mt-4">Test Button</Button>
      </div>
    </div>
  )
}

export default App
