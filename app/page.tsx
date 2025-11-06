import Link from 'next/link';

export default function Home() {
  const myName = "David"
  const techStack = ["Next.js", "Supabase", "TypeScript"]
  
  return (
    <main className="p-8">
      {/* Navigation */}
      <nav className="mb-8 flex gap-4 border-b pb-4">
        <Link href="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <Link href="/about" className="text-blue-600 hover:underline">
          About
        </Link>
      </nav>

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