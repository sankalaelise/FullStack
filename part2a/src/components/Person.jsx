const Person = ({ person, deletePerson }) => {
  const label = 'delete person'

  return (
    <p>
      {person.name} {person.number}
      <button onClick={deletePerson}>{label}</button>
    </p>
  )
}

export default Person