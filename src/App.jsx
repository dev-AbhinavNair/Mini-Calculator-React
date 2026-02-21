import { useState } from 'react'
import './App.css'

const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'];

function App() {

  const [input, setInput] = useState('');

  const handleClick = (value) => {

    if (value === 'C') {
      setInput('')
    } 
    
    else if (value === '=') {
        setInput(
          eval(input).toString())

    } 
    else {
      setInput(input + value)
    }
  }

  return (

    <>

      <h1>Calculator</h1>
      <input type="text" value={input} readOnly />
      <div className='buttons'>
        {
        buttons.map(btn => (
          <button key={btn} 
          onClick={() => handleClick(btn)}>{btn}</button>
        ))}
      </div>
    </>
  )
}

export default App
