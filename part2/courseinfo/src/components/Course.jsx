const Header = (props) => <h2>{props.course}</h2>

const Content = (props) => (
    <div>
        {props.parts.map((part) => <Part part={part} />)}
    </div>
)

const Part = (props) => (
  <p>
    {props.part.name} {props.part.exercises}
  </p>
)

const Total = (props) => <p><b>total of {props.total} exercises</b></p>

const Course = ({course}) => {
    return (    
        <div>
            <Header course={course.name} />
            <Content parts={course.parts} />
            <Total
                total={course.parts.reduce((sum, part) => sum + part.exercises, 0)}
            />
        </div>
    )
}

export default Course