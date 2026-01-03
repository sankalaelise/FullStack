import Info from './Info'

const Course = ({course}) => {
  const parts = course.parts

  return(
    <div>
      <h2> {course.name} </h2>
      <table>
        {parts.map(part => 
          <Info key={part.id} part={part} />
        )}
      </table>
    </div>
  )
}
export default Course