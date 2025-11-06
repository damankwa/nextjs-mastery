import Link from 'next/link'

export default function AboutPage() {
  const technologies = [
    { name: "Next.js", purpose: "Frontend + Backend" },
    { name: "Supabase", purpose: "Database + Auth" },
    { name: "n8n", purpose: "Automation" }
  ]
  
  return (
    <main className="p-8">

      {/* Page Content */}
      <h1 className="text-3xl font-bold text-purple-600 mb-6">
        About This Stack
      </h1>
      
      <div className="space-y-4">
        {technologies.map((tech) => (
          <div key={tech.name} className="border p-4 rounded">
            <h2 className="font-bold">{tech.name}</h2>
            <p className="text-gray-600">{tech.purpose}</p>
          </div>
        ))}
      </div>
    </main>
  )
}