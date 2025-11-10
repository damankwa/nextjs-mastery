import NameInput from '../components/NameInput'  // ← Go up one level (..)

export default function DemoPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Interactive Demo</h1>
      <p className="mb-6 text-gray-600">
        This page demonstrates Server and Client components working together.
      </p>
      
      <NameInput />
    </main>
  )
}
