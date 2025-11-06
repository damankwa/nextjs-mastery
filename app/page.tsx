import Link from 'next/link';

export default function Home() {
  const myName = "David"
  const techStack = ["Next.js", "Supabase", "TypeScript"]
  
  return (
    <main className="p-8">

      {/* Page Content */}
      <h1 className="text-4xl font-bold text-blue-600">
        Hello {myName}! I'm learning Next.js
      </h1>
      <p className="mt-4 text-gray-600">
        This is my first Next.js page!
      </p>
      <p className="mt-2 text-green-600">
        I'm learning: {techStack.join(", ")}
      </p>
    </main>
  )
}