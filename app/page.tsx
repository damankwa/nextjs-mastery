import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  
  // Query the employees table
  const { data: employees, error } = await supabase
    .from('employees')
    .select('*')
    .order('created_at', { ascending: false })
  
  const myName = "David"
  
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Hello {myName}! Employee Directory
      </h1>
      
      {/* Connection Status */}
      <div className={`${error ? 'bg-red-100 border-red-400' : 'bg-green-100 border-green-400'} border p-4 rounded mb-6`}>
        <p className="font-bold">
          {error ? '❌ Error loading employees' : `✅ Loaded ${employees?.length || 0} employees`}
        </p>
        {error && <p className="text-red-600 text-sm mt-2">{error.message}</p>}
      </div>
      
      {/* Employee List */}
      {!error && employees && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-4">Employees</h2>
          
          {employees.map((employee) => (
            <div 
              key={employee.id} 
              className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-800">
                {employee.full_name}
              </h3>
              <p className="text-gray-600">{employee.email}</p>
              <p className="text-sm text-gray-500">
                Department: {employee.department || 'Not assigned'}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Hired: {new Date(employee.hire_date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}