

// Datos iniciales — como te los daría el examen
const initialPeople = [
  { id: 1, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 2, name: 'Alice', email: 'alice@mail.com' },
  { id: 3, name: 'Bob', email: 'bob@mail.com' },
]

export default function App() {

 

  return (
    <div className="min-h-screen bg-white flex items-start justify-center pt-16">
      <div className="w-full max-w-md px-4">

        <ContactList /> 

        <hr className="border-gray-300 mb-6" />
        
        <EditContacts />


      </div>
    </div>
  )
}

function ContactList(){
  return (
        {/* Selector de personas */}
        <div className="flex gap-2 mb-6">
            <button
              className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
            >
              {person.name}
            </button>
      
        </div>
  )
}

function EditContacts(){

  return (
        {/* Formulario */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <label className="w-16 text-left text-gray-900 text-sm flex-shrink-0">
              Name:
            </label>
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="w-16 text-left text-gray-900 text-sm flex-shrink-0">
              Email:
            </label>
            <input
              type="email"
              className="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex gap-2 mt-5">
          <button
            className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
          >
            Save
          </button>
          <button
            className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
          >
            Reset
          </button>
        </div>
  )
}
