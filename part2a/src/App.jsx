import axios from 'axios'
import { useState, useEffect } from 'react'
import Person from './components/Person'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')

  useEffect(() => {
    console.log('effect')
    personService
          .getAll()
          .then(response => {
            setPersons(response.data)
          })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()
    console.log('button clicked', event.target)

    // tarkistetaan onko nimi jo listassa
    for(var i=0;i<persons.length;i++)
    {
      if(persons[i].name===newName)
        {   
          alert(`${newName} is already added to phonebook`) 
          setNewName('') 
          setNewNumber('') 
          return
      }
    }

    // tarkistetaan syötettiinkö numero
    const personObject = {
      name: newName,
      number: newNumber}
    
    personService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
      })

  }

  const deletePerson = (p) => {
    if (window.confirm(`Delete ${p.name}?`)) {
      personService
      .remove(p.id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== p.id))
        })
    }
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setNewFilter(event.target.value)
  }

  const personsToShow = newFilter === '' ? persons :
    persons.filter(person => person.name.toLowerCase().includes(newFilter.toLowerCase()))


  return (
    <div>
      <h2>Phonebook</h2>

      <form onSubmit={handleFilterChange}>
        <div>
          filter: <input value={newFilter} onChange={handleFilterChange} />
        </div>
      </form>

      <h3> Add persons </h3>

      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName}  onChange={handleNameChange}/>
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h3>Numbers</h3>
      <div>
        {personsToShow.map(person =>
          <Person key={person.name} person={person} 
          deletePerson={() => deletePerson(person)}/>
        )}
      </div>
    </div>
  )
}

export default App
