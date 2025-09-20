import './App.css'
import Fruits from './fruits'
import Actor from './actor'
import Singer from './singer'

function App() {

  const actor = ['Sakib Khan', 'Omar Sani', 'Bapparaj', 'Manna', 'Salman Shah', 'Rajjak']

  const singers = [
    { id: "1", name: "akash", song: "keu kothao new" },
    { id: "2", name: "kuddus Boyati", song: "kothay acho tumi" },
    { id: "3", name: "Momotaj", song: "Relgari" },
  ]

  return (
    <>
      <h1>React Core Concepts</h1>

      {
        singers.map((singer) => <Singer key={singer.id} name={singer.name} song={singer.song}></Singer>)
      }

      {
        actor.map((actor, index) => <Actor key={index} actor={actor}></Actor>)
      }

      <Fruits name='Apple' price="300৳" isBuy={true}></Fruits>
      <Fruits name='Banana' price="50৳" isBuy={false}></Fruits>
      <Fruits name='Orange' price="80৳" isBuy={false}></Fruits>
      <Player name="Sakib Al Hasan" runs="10,000" wicket='700'></Player>
      <Player name="Tamim Iqbal" runs="8,000"></Player>
      <Player name="Mushfiqur Rahim" runs="6,000"></Player>
      <Person></Person>
      <User name="Sakib" subject='Math'></User>
      <User name='Rakib' subject='Science'></User>
      <User name='Akib' subject='Biology'></User>
      <Student></Student>
      <Student></Student>
      <Student></Student>
    </>
  )
}


function Player({ name, runs, wicket }) {
  return (
    <div style={{
      border: '2px solid green',
      borderRadius: '15px',
    }} >
      <p>Player Name: {name}</p>
      <p>Player Run: {runs}</p>
      <p>Total Wicket: {wicket = 0}</p>
    </ div>
  )
}

function Person() {
  return (
    <p>I am a Person</p>
  )
}

function User(props) {
  const Subject = {
    subject: props.subject,
  }

  return (
    <div style={{
      border: '2px solid yellow',
    }}>
      <p>User Name: {props.name}</p>
      <p>Subject: {Subject.subject}</p>
    </div>
  )
}



function Student() {
  const studentStyle = {
    color: 'green',
  }

  return (
    <div className='student-card'>
      <h2 style={studentStyle}>Student Details</h2>
      <p style={{
        border: '2px solid green',
      }}>Name: Akkas</p>
      <p>Dept: Math</p>
      <p>Age: 20</p>
    </div>
  )
}

export default App
