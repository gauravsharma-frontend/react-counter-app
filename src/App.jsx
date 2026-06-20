import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)



  const addValue = () => {

    if (counter >= 20) {

      alert("you can not go above 20");
      return
    } else {

      setCounter(counter + 1)
    }
  }


  const removeValue = () => {
    if (counter <= 0) {

      alert("you can not go below 0");
      return
    } else {

      setCounter(counter - 1)
    }
  }


return (
  <div className="container">
    <h1>Counter App</h1>

    <h2>{counter}</h2>

    <button
      className="btn-increase"
      onClick={addValue}
    >
      Increase Value
    </button>

    <br />

    <button
      className="btn-decrease"
      onClick={removeValue}
    >
      Decrease Value
    </button>
  </div>
)
}

export default App
