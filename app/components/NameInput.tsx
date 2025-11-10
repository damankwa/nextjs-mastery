'use client'

import { useState } from 'react'

export default function NameInput() {
  const [name, setName] = useState('')
  
  return (
    <div className="p-4 border rounded">
      <label className="block mb-2 font-medium">
        Enter your name:
      </label>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-3 py-2 rounded w-full mb-4"
        placeholder="Type your name..."
      />
      
      {name && (
        <p className="text-xl">
          Hello <span className="font-bold text-blue-600">{name}</span>!
        </p>
      )}
    </div>
  )
}