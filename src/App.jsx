import './App.css'
import Counter from './counter'
import Friend from './Friend'
import Friends from './Friends'
import Team from './Team'
import Todos from './Todo'
import Users from './Users'

function App() {

  function handleClick() {
    alert('button clicked')
  }

  const addToFive = (num) => {
    alert(num + 5)
  }

  return (
    <>

      <h2>Core concepts part2 React</h2>
      <Users></Users>
      {/* <Todos></Todos> */}
      <Friends></Friends>
      <Team></Team>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => { alert('clicked') }}>Click Me2</button>
      <button onClick={() => (addToFive(32))}>Click</button>

    </>
  )
}

export default App
