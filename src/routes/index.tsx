import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white px-6">
      <h1 className="text-5xl font-bold mb-4 text-center">
        Welcome to My App
      </h1>

      <p className="text-gray-300 text-lg max-w-xl text-center mb-8">
        This is a simple clean landing page. Start building your application by
        editing the file:
        <code className="ml-2 px-2 py-1 bg-slate-800 rounded text-cyan-400">
          /src/routes/index.tsx
        </code>
      </p>

      <a
        href="#"
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition"
      >
        Get Started
      </a>
    </div>
  )
}

export default App
