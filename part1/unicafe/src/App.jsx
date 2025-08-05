import { useState } from 'react'

const Title = (props) => (<h1>{props.title}</h1>)

const Button = ({onClick, name}) => (<button onClick={onClick}>{name}</button>)

const StatisticLine = ({props: {name, number, unit}}) => {
  return (
    <tr>
      <td>{name}</td> 
      <td>{number} {unit}</td>
    </tr>
  )
}
  


const Feedback = ({props: {title, good, neutral, bad}}) => {
  return (
    <div>
      <Title title={title}/>
      <Button onClick={good.onClick} name={good.name}/>
      <Button onClick={neutral.onClick} name={neutral.name}/>
      <Button onClick={bad.onClick} name={bad.name}/>
    </div>
  )
}

const Statistics = ({props: {title, good, neutral, bad, all, average, positive}}) => {
  if (all.number !== 0){
    return (
      <div>
        <Title title={title}/>
        <table>
          <tbody>
            <StatisticLine props={good}/>
            <StatisticLine props={neutral}/>
            <StatisticLine props={bad}/>
            <StatisticLine props={all}/>
            <StatisticLine props={average}/>
            <StatisticLine props={positive}/>
          </tbody>
        </table>
      </div>
    )
  } else {
    return (
      <div>
        <Title title={title}/>
        <p>No feedback given</p>
      </div>
    )
  }
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const goodObj = {
    name: "good",
    onClick: () => setGood(good+1),
    number: good,
    unit: ""
  }
  const neutralObj = {
    name: "neutral",
    onClick: () => setNeutral(neutral+1),
    number: neutral,
    unit: ""
  }
  const badObj = {
    name: "bad",
    onClick: () => setBad(bad+1),
    number: bad,
    unit: ""
  }
  const all = {
    name: "all",
    number: good+neutral+bad,
    unit: ""
  }
  const average = {
    name: "average",
    number: (good*1+neutral*0+bad*-1)/all.number,
    unit: ""
  }
  const positive = {
    name: "positive",
    number: good!==0 ? good/all.number*100 : 0,
    unit: "%"
  }
  const feedback = {
    title: "give feedback",
    good: goodObj,
    neutral: neutralObj,
    bad: badObj
  }
  const statistics = {
    title: "statistics",
    good: goodObj,
    neutral: neutralObj,
    bad: badObj,
    all: all,
    average: average,
    positive: positive
  }
  return (
    <div>
      <Feedback props={feedback}/>
      <Statistics props={statistics}/>
    </div>
  )
}

export default App