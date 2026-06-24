
import {useState, useEffect, useRef} from 'react';

// Datos iniciales — como te los daría el examen
const initialPeople = [
  { id: 1, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 2, name: 'Alice', email: 'alice@mail.com' },
  { id: 3, name: 'Bob', email: 'bob@mail.com' },
]

export default function App() {

  const [people, setPeople]=useState(initialPeople);
  const [person, setPerson]=useState(initialPeople[0]);

  const handleSelectPeople=(contact)=>{
      setPerson(contact)
  }

  const handleSave=(contactData)=>{
      setPeople(prev=>prev.map(p=>(
          p.id===contactData.id?contactData:p
        )))
  }



  return (
    <div className="min-h-screen bg-white flex items-start justify-center pt-16">
      <div className="w-full max-w-md px-4">

        <ContactList peopleList={people}  onSelectPeople={handleSelectPeople}/> 

        <hr className="border-gray-300 mb-6" />
        
        <EditContacts contact={person} key={person.id} onSave={handleSave}  />


      </div>
    </div>
  )
}

function ContactList({peopleList, onSelectPeople}){
  return (
        <div className="flex gap-2 mb-6">
            {peopleList.map(p=>(
              <button key={p.id}
                className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
                onClick={()=>onSelectPeople(p)}
              >
                {p.name}
              </button>
              ))}
        </div>
  )
}

function EditContacts({contact,onSave, onReset}){


  const [name, setName]=useState(contact.name)
  const [email, setEmail]=useState(contact.email)

  const inputRef=useRef(null);

  useEffect(()=>{
    inputRef.current?.focus();
  },[])

  return (
    <>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <label className="w-16 text-left text-gray-900 text-sm flex-shrink-0">
              Name:
            </label>
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={name}
              onChange={e => setName(e.target.value)}
              ref={inputRef}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="w-16 text-left text-gray-900 text-sm flex-shrink-0">
              Email:
            </label>
            <input
              type="email"
              className="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2 mt-5">
          <button
            className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
            onClick={()=>onSave({id:contact.id,name:name,email:email})}
          >
            Save
          </button>
          <button
            className="px-4 py-2 rounded-md border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm text-gray-900 font-normal transition-colors"
            onClick={()=>{
              setName(contact.name);
              setEmail(contact.email);
              }}
          >
            Reset
          </button>
        </div>
      </>  
  )
}
